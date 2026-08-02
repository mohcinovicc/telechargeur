import React from 'react';
import { Zap, ShieldCheck, Music, Cpu, HardDrive, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

const FEATURES = [
  {
    icon: <Zap className="w-6 h-6 text-amber-500" />,
    title: 'Convertisseur MP3 Ultra Rapide',
    description: 'Notre moteur FFmpeg optimisé permet de convertir MP4 en MP3 en quelques secondes seulement.'
  },
  {
    icon: <Music className="w-6 h-6 text-indigo-500" />,
    title: 'Qualité Audio HD 320 kbps',
    description: 'Conservez une qualité sonore exceptionnelle avec un choix de bitrate de 128 kbps à 320 kbps.'
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
    title: '100% Confidentiel & Sécurisé',
    description: 'Vos fichiers vidéos et audios convertis sont automatiquement supprimés définitivement après 1 heure.'
  },
  {
    icon: <HardDrive className="w-6 h-6 text-purple-500" />,
    title: 'Prise en Charge des Fichiers de 2 Go',
    description: 'Convertissez des fichiers vidéo volumineux (films, podcasts, tutoriels) sans restriction de taille.'
  },
  {
    icon: <Layers className="w-6 h-6 text-pink-500" />,
    title: 'Tous Formats Vidéo Acceptés',
    description: 'Convertissez facilement MP4 en MP3, ainsi que les fichiers MOV, AVI, MKV, WEBM, FLV et WMV.'
  },
  {
    icon: <Cpu className="w-6 h-6 text-cyan-500" />,
    title: 'Extracteur depuis URL Publiques',
    description: 'Extrairez directement le son des vidéos TikTok, Instagram, Vimeo, Twitch, Reddit et bien plus.'
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-xs font-extrabold uppercase tracking-widest text-indigo-500 mb-2">
          Performances & Qualité Supérieure
        </h2>
        <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Pourquoi utiliser notre Convertisseur MP3 ?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURES.map((feat, index) => (
          <motion.div
            key={feat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-glow transition-all duration-300 group"
          >
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 w-fit mb-4 group-hover:scale-110 transition-transform">
              {feat.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{feat.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{feat.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
