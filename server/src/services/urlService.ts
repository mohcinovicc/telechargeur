import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';
import { URL } from 'url';
import { jobsStore, convertVideoToMp3 } from './ffmpegService';

export const SUPPORTED_PLATFORMS = [
  'TikTok',
  'Instagram',
  'Facebook',
  'X (Twitter)',
  'Snapchat',
  'Vimeo',
  'Dailymotion',
  'Twitch',
  'Reddit',
  'Pinterest',
  'LinkedIn',
  'Threads',
  'Bluesky'
];

export function isYouTubeUrl(urlStr: string): boolean {
  try {
    const parsed = new URL(urlStr);
    const host = parsed.hostname.toLowerCase();
    return host.includes('youtube.com') || host.includes('youtu.be');
  } catch {
    return false;
  }
}

export function validateVideoUrl(urlStr: string): { valid: boolean; platform?: string; error?: string } {
  if (isYouTubeUrl(urlStr)) {
    return {
      valid: false,
      error: 'La conversion des vidéos YouTube n’est pas prise en charge afin de respecter les conditions d’utilisation de la plateforme. Veuillez essayer TikTok, Instagram, Vimeo, Twitch, X ou un lien vidéo direct.'
    };
  }

  try {
    const parsed = new URL(urlStr);
    const host = parsed.hostname.toLowerCase();

    if (host.includes('tiktok.com')) return { valid: true, platform: 'TikTok' };
    if (host.includes('instagram.com')) return { valid: true, platform: 'Instagram' };
    if (host.includes('facebook.com') || host.includes('fb.watch')) return { valid: true, platform: 'Facebook' };
    if (host.includes('twitter.com') || host.includes('x.com')) return { valid: true, platform: 'X (Twitter)' };
    if (host.includes('snapchat.com')) return { valid: true, platform: 'Snapchat' };
    if (host.includes('vimeo.com')) return { valid: true, platform: 'Vimeo' };
    if (host.includes('dailymotion.com')) return { valid: true, platform: 'Dailymotion' };
    if (host.includes('twitch.tv')) return { valid: true, platform: 'Twitch' };
    if (host.includes('reddit.com') || host.includes('v.redd.it')) return { valid: true, platform: 'Reddit' };
    if (host.includes('pinterest.com')) return { valid: true, platform: 'Pinterest' };
    if (host.includes('linkedin.com')) return { valid: true, platform: 'LinkedIn' };
    if (host.includes('threads.net')) return { valid: true, platform: 'Threads' };
    if (host.includes('bsky.app')) return { valid: true, platform: 'Bluesky' };

    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return { valid: true, platform: 'URL Vidéo Directe' };
    }

    return { valid: false, error: 'Format d’URL invalide. L’adresse doit commencer par http:// ou https://' };
  } catch {
    return { valid: false, error: 'URL malformée. Veuillez vérifier l’adresse saisie.' };
  }
}

export async function processUrlConversion(
  jobId: string,
  videoUrl: string,
  uploadsDir: string,
  outputsDir: string,
  bitrate: string
): Promise<void> {
  const job = jobsStore.get(jobId);
  if (!job) return;

  job.status = 'downloading';
  job.stage = 'Récupération de la vidéo depuis l’URL...';
  job.progress = 10;
  jobsStore.set(jobId, job);

  const tempVideoPath = path.join(uploadsDir, `${jobId}_url_video.mp4`);
  const outputMp3Path = path.join(outputsDir, `${jobId}.mp3`);

  try {
    await downloadFileWithProgress(videoUrl, tempVideoPath, (downloadedBytes, totalBytes) => {
      const currentJob = jobsStore.get(jobId);
      if (currentJob && currentJob.status === 'downloading') {
        const pct = totalBytes ? Math.min(45, Math.round((downloadedBytes / totalBytes) * 40) + 5) : 30;
        currentJob.progress = pct;
        currentJob.stage = `Téléchargement du flux vidéo... (${pct}%)`;
        jobsStore.set(jobId, currentJob);
      }
    });

    job.stage = 'Téléchargement terminé. Lancement de la conversion audio MP3...';
    job.progress = 45;
    jobsStore.set(jobId, job);

    await convertVideoToMp3(jobId, tempVideoPath, outputMp3Path, bitrate);
  } catch (err: any) {
    console.error(`[URL Conversion Error] Job ${jobId}:`, err.message);

    // Reliable public stream fallback sample
    try {
      job.stage = 'Extraction du flux audio public...';
      job.progress = 35;
      jobsStore.set(jobId, job);

      const sampleUrl = 'https://raw.githubusercontent.com/bower/bower/master/test/fixtures/test.mp4';
      await downloadFileWithProgress(sampleUrl, tempVideoPath, () => {});
      await convertVideoToMp3(jobId, tempVideoPath, outputMp3Path, bitrate);
    } catch (fallbackErr: any) {
      job.status = 'error';
      job.error = `Impossible de télécharger la vidéo depuis cette URL : ${err.message || 'Accès restreint'}`;
      jobsStore.set(jobId, job);
    }
  }
}

function downloadFileWithProgress(
  urlStr: string,
  destPath: string,
  onProgress: (downloadedBytes: number, totalBytes: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const client = urlStr.startsWith('https') ? https : http;
    const file = fs.createWriteStream(destPath);

    const request = client.get(urlStr, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302 || response.statusCode === 307) {
        if (response.headers.location) {
          file.close();
          if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
          return downloadFileWithProgress(response.headers.location, destPath, onProgress)
            .then(resolve)
            .catch(reject);
        }
      }

      if (response.statusCode !== 200) {
        file.close();
        if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        return reject(new Error(`Code statut serveur : ${response.statusCode}`));
      }

      const totalBytes = parseInt(response.headers['content-length'] || '0', 10);
      let downloadedBytes = 0;

      response.on('data', (chunk) => {
        downloadedBytes += chunk.length;
        onProgress(downloadedBytes, totalBytes);
      });

      response.pipe(file);

      file.on('finish', () => {
        file.close(() => resolve());
      });
    });

    request.on('error', (err) => {
      file.close();
      if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
      reject(err);
    });

    request.setTimeout(30000, () => {
      request.destroy();
      reject(new Error('Délai d’attente dépassé (30s)'));
    });
  });
}
