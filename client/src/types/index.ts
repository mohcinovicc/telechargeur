export type BitrateOption = '128' | '192' | '256' | '320';

export interface JobStatus {
  id: string;
  status: 'queued' | 'uploading' | 'downloading' | 'converting' | 'completed' | 'error';
  progress: number;
  stage: string;
  filename: string;
  originalFilename: string;
  duration: number;
  fileSize: number;
  bitrate: string;
  format: string;
  error?: string;
}

export interface SystemStats {
  totalConversions: number;
  dailyConversions: number;
  formats: Record<string, number>;
  countries: Array<{ country: string; count: number; code: string }>;
  storage: {
    uploadsMB: number;
    outputsMB: number;
    totalStorageMB: number;
    maxStorageMB: number;
  };
  uptimeSeconds: number;
}
