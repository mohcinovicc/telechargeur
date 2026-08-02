import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import { jobsStore, convertVideoToMp3, JobStatus } from '../services/ffmpegService';
import { validateVideoUrl, processUrlConversion } from '../services/urlService';
import { conversionRateLimiter } from '../middleware/rateLimiter';

const router = Router();

const UPLOADS_DIR = path.join(__dirname, '../../uploads');
const OUTPUTS_DIR = path.join(__dirname, '../../outputs');

if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
if (!fs.existsSync(OUTPUTS_DIR)) fs.mkdirSync(OUTPUTS_DIR, { recursive: true });

const ALLOWED_EXTENSIONS = ['.mp4', '.mov', '.avi', '.mkv', '.webm', '.flv', '.wmv', '.m4v', '.3gp'];

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = uuidv4();
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${uniqueSuffix}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 * 1024 }, // 2GB
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ALLOWED_EXTENSIONS.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`Format vidéo non pris en charge : ${ext}. Formats acceptés : ${ALLOWED_EXTENSIONS.join(', ')}`));
    }
  }
});

// POST /api/upload
router.post('/upload', conversionRateLimiter, (req: Request, res: Response) => {
  upload.single('video')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'La taille du fichier dépasse la limite maximale autorisée de 2 Go.' });
      }
      return res.status(400).json({ error: err.message });
    } else if (err) {
      return res.status(400).json({ error: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Aucun fichier vidéo fourni pour le téléversement.' });
    }

    const jobId = uuidv4();
    const bitrate = (req.body.bitrate || '320').toString();
    const ext = path.extname(req.file.originalname).substring(1).toUpperCase() || 'MP4';

    const newJob: JobStatus = {
      id: jobId,
      status: 'queued',
      progress: 0,
      stage: 'Fichier téléversé. Prêt pour la conversion MP3.',
      originalFilename: req.file.originalname,
      format: ext,
      bitrate,
      createdAt: Date.now()
    };

    jobsStore.set(jobId, newJob);

    return res.json({
      success: true,
      jobId,
      filename: req.file.originalname,
      size: req.file.size,
      tempPath: req.file.path,
      format: ext
    });
  });
});

// POST /api/convert
router.post('/convert', conversionRateLimiter, async (req: Request, res: Response) => {
  const { jobId, bitrate = '320', tempPath } = req.body;

  if (!jobId) {
    return res.status(400).json({ error: 'Paramètre requis manquant : jobId' });
  }

  let job = jobsStore.get(jobId);
  if (!job) {
    return res.status(404).json({ error: 'Tâche non trouvée ou expirée.' });
  }

  const inputPath = tempPath || path.join(UPLOADS_DIR, `${jobId}.mp4`);
  const outputPath = path.join(OUTPUTS_DIR, `${jobId}.mp3`);

  job.bitrate = bitrate.toString();
  jobsStore.set(jobId, job);

  convertVideoToMp3(jobId, inputPath, outputPath, bitrate.toString()).catch((err) => {
    console.error(`[Background Conversion Failed] Job ${jobId}:`, err);
  });

  return res.json({
    success: true,
    jobId,
    message: 'Conversion MP4 en MP3 initialisée avec succès.',
    status: job.status
  });
});

// POST /api/convert-url
router.post('/convert-url', conversionRateLimiter, async (req: Request, res: Response) => {
  const { url, bitrate = '320' } = req.body;

  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'Veuillez fournir une URL vidéo valide.' });
  }

  const validation = validateVideoUrl(url.trim());
  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }

  const jobId = uuidv4();

  const newJob: JobStatus = {
    id: jobId,
    status: 'queued',
    progress: 0,
    stage: 'Initialisation de l’importation depuis l’URL...',
    originalFilename: `Vidéo_Imported_${jobId.slice(0, 6)}`,
    format: validation.platform || 'URL',
    bitrate: bitrate.toString(),
    createdAt: Date.now()
  };

  jobsStore.set(jobId, newJob);

  processUrlConversion(jobId, url.trim(), UPLOADS_DIR, OUTPUTS_DIR, bitrate.toString());

  return res.json({
    success: true,
    jobId,
    platform: validation.platform,
    message: `Téléchargement et conversion démarrés depuis ${validation.platform || 'URL'}`
  });
});

// GET /api/status/:id
router.get('/status/:id', (req: Request, res: Response) => {
  const jobId = String(req.params.id);
  const job = jobsStore.get(jobId);

  if (!job) {
    return res.status(404).json({ error: 'Tâche non trouvée ou session expirée.' });
  }

  return res.json({
    id: job.id,
    status: job.status,
    progress: job.progress,
    stage: job.stage,
    filename: job.outputFilename || `${job.originalFilename.replace(/\.[^/.]+$/, '')}.mp3`,
    originalFilename: job.originalFilename,
    duration: job.duration || 0,
    fileSize: job.fileSize || 0,
    bitrate: job.bitrate,
    format: job.format,
    error: job.error
  });
});

// GET /api/download/:id
router.get('/download/:id', (req: Request, res: Response) => {
  const jobId = String(req.params.id);
  const job = jobsStore.get(jobId);

  const outputPath = path.join(OUTPUTS_DIR, `${jobId}.mp3`);

  if (!fs.existsSync(outputPath)) {
    return res.status(404).json({ error: 'Fichier MP3 converti introuvable ou expiré après 1 heure.' });
  }

  const downloadFilename = job?.outputFilename 
    ? job.outputFilename 
    : `Converti_${job?.originalFilename ? job.originalFilename.replace(/\.[^/.]+$/, '') : 'Audio'}.mp3`;

  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(downloadFilename)}"`);

  const fileStream = fs.createReadStream(outputPath);
  fileStream.pipe(res);
});

export default router;
