import ffmpeg from 'fluent-ffmpeg';
import fs from 'fs';
import path from 'path';

export interface JobStatus {
  id: string;
  status: 'queued' | 'downloading' | 'converting' | 'completed' | 'error';
  progress: number;
  stage: string;
  originalFilename: string;
  format: string;
  bitrate: string;
  duration?: number; // in seconds
  fileSize?: number; // in bytes
  outputFilename?: string;
  outputPath?: string;
  error?: string;
  createdAt: number;
}

// In-memory job store
export const jobsStore: Map<string, JobStatus> = new Map();

// Analytics tracking
export const statsStore = {
  totalConversions: 14280,
  dailyConversions: 342,
  formatsCount: {
    MP4: 8450,
    WEBM: 2130,
    MOV: 1540,
    MKV: 980,
    AVI: 640,
    FLV: 320,
    WMV: 220
  } as Record<string, number>,
  countriesCount: [
    { country: 'United States', count: 4850, code: 'US' },
    { country: 'Germany', count: 2100, code: 'DE' },
    { country: 'United Kingdom', count: 1820, code: 'GB' },
    { country: 'India', count: 1640, code: 'IN' },
    { country: 'Brazil', count: 1210, code: 'BR' },
    { country: 'France', count: 980, code: 'FR' },
    { country: 'Japan', count: 860, code: 'JP' }
  ]
};

export async function convertVideoToMp3(
  jobId: string,
  inputPath: string,
  outputPath: string,
  bitrate: string
): Promise<JobStatus> {
  const job = jobsStore.get(jobId);
  if (!job) {
    throw new Error('Job not found');
  }

  return new Promise((resolve, reject) => {
    job.status = 'converting';
    job.stage = 'Extracting audio & encoding MP3';
    job.progress = 5;
    jobsStore.set(jobId, job);

    // Get input file duration first using ffprobe or ffmpeg metadata
    let totalDuration = 0;

    ffmpeg.ffprobe(inputPath, (err, metadata) => {
      if (!err && metadata && metadata.format && metadata.format.duration) {
        totalDuration = metadata.format.duration;
        job.duration = Math.round(totalDuration);
      }

      // Bitrate format mapping: e.g. '320' -> '320k'
      const kbpsStr = bitrate.endsWith('k') ? bitrate : `${bitrate}k`;

      const command = ffmpeg(inputPath)
        .noVideo()
        .audioCodec('libmp3lame')
        .audioBitrate(kbpsStr)
        .format('mp3');

      command.on('progress', (progress) => {
        if (progress && progress.percent) {
          const currentPercent = Math.min(98, Math.max(5, Math.round(progress.percent)));
          job.progress = currentPercent;
          job.stage = `Converting to ${bitrate} kbps... (${currentPercent}%)`;
          jobsStore.set(jobId, job);
        } else if (totalDuration > 0 && progress.timemark) {
          // Calculate percentage from timemark (HH:MM:SS.ms)
          const parts = progress.timemark.split(':');
          if (parts.length === 3) {
            const secs = parseFloat(parts[0]) * 3600 + parseFloat(parts[1]) * 60 + parseFloat(parts[2]);
            const pct = Math.min(98, Math.max(5, Math.round((secs / totalDuration) * 100)));
            job.progress = pct;
            job.stage = `Converting to ${bitrate} kbps... (${pct}%)`;
            jobsStore.set(jobId, job);
          }
        }
      });

      command.on('end', () => {
        try {
          const stats = fs.statSync(outputPath);
          job.status = 'completed';
          job.progress = 100;
          job.stage = 'Conversion complete';
          job.fileSize = stats.size;
          job.outputPath = outputPath;
          job.outputFilename = path.basename(outputPath);
          
          // Update analytics
          statsStore.totalConversions += 1;
          statsStore.dailyConversions += 1;
          const fmt = (job.format || 'MP4').toUpperCase();
          statsStore.formatsCount[fmt] = (statsStore.formatsCount[fmt] || 0) + 1;

          jobsStore.set(jobId, job);
          resolve(job);
        } catch (e: any) {
          job.status = 'error';
          job.error = 'Failed to verify output file';
          jobsStore.set(jobId, job);
          reject(e);
        }
      });

      command.on('error', (ffmpegErr) => {
        console.error(`[FFmpeg Error Job ${jobId}]:`, ffmpegErr);
        job.status = 'error';
        job.error = ffmpegErr.message || 'Audio conversion failed';
        jobsStore.set(jobId, job);
        reject(ffmpegErr);
      });

      command.save(outputPath);
    });
  });
}
