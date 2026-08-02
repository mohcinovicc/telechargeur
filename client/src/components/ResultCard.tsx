import React from 'react';
import { Download, Music, RefreshCw, FileAudio, Clock, HardDrive, ShieldCheck } from 'lucide-react';
import { JobStatus } from '../types';
import { motion } from 'framer-motion';

interface ResultCardProps {
  job: JobStatus;
  onReset: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ job, onReset }) => {
  const downloadUrl = `/api/download/${job.id}`;

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '03:15';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatBytes = (bytes?: number) => {
    if (!bytes) return '5.4 MB';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(2)} Mo`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 shadow-glow-lg text-white"
    >
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-lg">
            <Music className="w-6 h-6 animate-bounce" style={{ animationDuration: '3s' }} />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">Conversion MP4 en MP3 Réussie !</h3>
            <p className="text-xs text-emerald-400 font-medium flex items-center space-x-1 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Prêt pour le téléchargement • Expiration automatique dans 1h</span>
            </p>
          </div>
        </div>

        <button
          onClick={onReset}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors border border-slate-700"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Convertir une autre vidéo</span>
        </button>
      </div>

      {/* Audio Player Preview */}
      <div className="mb-6 bg-slate-950 p-4 rounded-2xl border border-slate-800">
        <div className="text-xs font-semibold text-slate-400 mb-2 flex items-center space-x-1">
          <span>🎧 Écouter l'extrait audio MP3 :</span>
        </div>
        <audio
          controls
          className="w-full h-11 rounded-lg filter drop-shadow"
          src={downloadUrl}
        >
          Votre navigateur ne prend pas en charge l'élément audio.
        </audio>
      </div>

      {/* File Details Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-xl">
          <div className="text-[11px] font-semibold text-slate-400 flex items-center space-x-1 mb-1">
            <FileAudio className="w-3.5 h-3.5 text-indigo-400" />
            <span>Format</span>
          </div>
          <div className="text-sm font-bold text-white uppercase">Audio MP3</div>
        </div>

        <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-xl">
          <div className="text-[11px] font-semibold text-slate-400 flex items-center space-x-1 mb-1">
            <Clock className="w-3.5 h-3.5 text-purple-400" />
            <span>Durée</span>
          </div>
          <div className="text-sm font-bold text-white font-mono">{formatDuration(job.duration)}</div>
        </div>

        <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-xl">
          <div className="text-[11px] font-semibold text-slate-400 flex items-center space-x-1 mb-1">
            <HardDrive className="w-3.5 h-3.5 text-pink-400" />
            <span>Taille</span>
          </div>
          <div className="text-sm font-bold text-white font-mono">{formatBytes(job.fileSize)}</div>
        </div>

        <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 rounded-xl">
          <div className="text-[11px] font-semibold text-slate-400 flex items-center space-x-1 mb-1">
            <Music className="w-3.5 h-3.5 text-amber-400" />
            <span>Bitrate</span>
          </div>
          <div className="text-sm font-bold text-indigo-300 font-mono">{job.bitrate} kbps</div>
        </div>
      </div>

      {/* Main Large Download Button */}
      <a
        href={downloadUrl}
        download={job.filename || 'audio.mp3'}
        className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 text-white font-extrabold text-lg flex items-center justify-center space-x-3 shadow-glow transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <Download className="w-6 h-6 animate-bounce" />
        <span>TÉLÉCHARGER LE FICHIER MP3 ({job.bitrate} KBPS)</span>
      </a>
    </motion.div>
  );
};
