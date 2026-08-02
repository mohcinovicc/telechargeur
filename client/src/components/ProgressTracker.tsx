import React, { useEffect, useState } from 'react';
import { Loader2, Sparkles, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { JobStatus } from '../types';

interface ProgressTrackerProps {
  job: JobStatus;
  onReset: () => void;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({ job, onReset }) => {
  const [estimatedSeconds, setEstimatedSeconds] = useState<number>(12);

  useEffect(() => {
    if (job.progress > 0 && job.progress < 100) {
      const remainingPct = 100 - job.progress;
      const est = Math.max(1, Math.round((remainingPct / 100) * 15));
      setEstimatedSeconds(est);
    }
  }, [job.progress]);

  const isError = job.status === 'error';
  const isCompleted = job.status === 'completed';

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          {isError ? (
            <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <AlertTriangle className="w-6 h-6" />
            </div>
          ) : isCompleted ? (
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          ) : (
            <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 animate-spin">
              <Loader2 className="w-6 h-6" />
            </div>
          )}

          <div>
            <h3 className="text-lg font-bold text-white">
              {isError ? 'Erreur de Conversion' : isCompleted ? 'Conversion Terminée !' : job.stage || 'Traitement de la vidéo MP4...'}
            </h3>
            <p className="text-xs text-slate-400 truncate max-w-xs sm:max-w-md">
              Fichier : <span className="font-semibold text-slate-200">{job.originalFilename}</span>
            </p>
          </div>
        </div>

        {!isCompleted && !isError && (
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>~{estimatedSeconds}s restantes</span>
          </div>
        )}
      </div>

      {!isError && (
        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-indigo-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cible MP3 : {job.bitrate} kbps</span>
            </span>
            <span className="text-slate-300 font-mono text-sm">{job.progress}%</span>
          </div>

          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-300 ease-out shadow-glow"
              style={{ width: `${Math.max(5, job.progress)}%` }}
            />
          </div>
        </div>
      )}

      {isError && (
        <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm">
          <p className="font-semibold mb-1">Échec du traitement vidéo :</p>
          <p className="text-xs opacity-90">{job.error || 'Une erreur est survenue lors de la conversion.'}</p>
          <button
            onClick={onReset}
            className="mt-4 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors"
          >
            Convertir un autre fichier MP4
          </button>
        </div>
      )}

      {!isError && (
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/80 text-center">
          <div className={`p-2 rounded-lg text-xs font-medium ${job.progress >= 20 ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' : 'text-slate-500'}`}>
            1. Importation MP4
          </div>
          <div className={`p-2 rounded-lg text-xs font-medium ${job.progress >= 50 ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20' : 'text-slate-500'}`}>
            2. Extraction Audio
          </div>
          <div className={`p-2 rounded-lg text-xs font-medium ${job.progress >= 90 ? 'bg-pink-500/10 text-pink-300 border border-pink-500/20' : 'text-slate-500'}`}>
            3. Encodage MP3
          </div>
        </div>
      )}
    </div>
  );
};
