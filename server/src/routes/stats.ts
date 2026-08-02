import { Router, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { statsStore } from '../services/ffmpegService';

const router = Router();

const UPLOADS_DIR = path.join(__dirname, '../../uploads');
const OUTPUTS_DIR = path.join(__dirname, '../../outputs');

function getDirectorySizeInMB(dirPath: string): number {
  if (!fs.existsSync(dirPath)) return 0;
  let totalBytes = 0;
  try {
    const files = fs.readdirSync(dirPath);
    for (const file of files) {
      const filePath = path.join(dirPath, file);
      const stats = fs.statSync(filePath);
      if (stats.isFile()) {
        totalBytes += stats.size;
      }
    }
  } catch (err) {
    console.error(`[Stats] Error calculating size for ${dirPath}:`, err);
  }
  return parseFloat((totalBytes / (1024 * 1024)).toFixed(2));
}

// GET /api/stats
router.get('/', (req: Request, res: Response) => {
  const uploadsMB = getDirectorySizeInMB(UPLOADS_DIR);
  const outputsMB = getDirectorySizeInMB(OUTPUTS_DIR);
  const totalStorageMB = parseFloat((uploadsMB + outputsMB).toFixed(2));

  return res.json({
    totalConversions: statsStore.totalConversions,
    dailyConversions: statsStore.dailyConversions,
    formats: statsStore.formatsCount,
    countries: statsStore.countriesCount,
    storage: {
      uploadsMB,
      outputsMB,
      totalStorageMB,
      maxStorageMB: 102400 // 100 GB server threshold example
    },
    uptimeSeconds: process.uptime()
  });
});

export default router;
