import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const PLATFORMS = [
  { name: 'TikTok', category: 'Vidéos Courtes' },
  { name: 'Instagram', category: 'Reels & Clips' },
  { name: 'Facebook', category: 'Vidéos Publiques' },
  { name: 'X (Twitter)', category: 'Vidéos Sociales' },
  { name: 'Snapchat', category: 'Spotlight' },
  { name: 'Vimeo', category: 'Vidéos HD' },
  { name: 'Dailymotion', category: 'Flux Vidéo' },
  { name: 'Twitch', category: 'Clips & VOD' },
  { name: 'Reddit', category: 'Vidéos Communautaires' },
  { name: 'Pinterest', category: 'Pins Vidéo' },
  { name: 'LinkedIn', category: 'Vidéos Pro' },
  { name: 'Threads', category: 'Clips Médias' },
  { name: 'Bluesky', category: 'Flux Sociaux' }
];

export const Platforms: React.FC = () => {
  return (
    <section id="platforms" className="py-16 bg-slate-100/60 dark:bg-slate-900/40 border-y border-gray-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-indigo-500 mb-2">
            Compatibilité Universelle
          </h2>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Plateformes Vidéo Prises en Charge
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Collez n'importe quelle URL vidéo publique pour convertir la piste audio en fichier MP3 haute définition.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 mb-10">
          {PLATFORMS.map((platform) => (
            <motion.div
              key={platform.name}
              whileHover={{ scale: 1.03 }}
              className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 flex items-center space-x-2.5 shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <div className="overflow-hidden">
                <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{platform.name}</div>
                <div className="text-[10px] text-slate-400 truncate">{platform.category}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-300 text-xs font-semibold flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 text-amber-500" />
            <span>
              <strong>Information :</strong> La conversion des vidéos YouTube est strictement désactivée pour respecter les conditions d'utilisation de la plateforme.
            </span>
          </div>
          <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-500 text-[10px] uppercase font-mono tracking-wider">
            Interdit
          </span>
        </div>
      </div>
    </section>
  );
};
