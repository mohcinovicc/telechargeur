import React from 'react';
import { X, Check, Zap, Crown } from 'lucide-react';
import { motion } from 'framer-motion';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl my-8"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold mb-3 border border-amber-500/30">
            <Crown className="w-3.5 h-3.5" />
            <span>Passez à la Version PRO</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white">Débloquez la Conversion MP3 en Lot</h2>
          <p className="text-sm text-slate-400 mt-2">
            Obtenez des conversions par lots illimitées, la priorité absolue sur nos serveurs et une vitesse 5x plus rapide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-1">Gratuit Toujours</h3>
            <p className="text-xs text-slate-400 mb-4">Parfait pour convertir vos fichiers MP4 occasionnellement</p>
            <div className="text-3xl font-extrabold text-white mb-6">0 € <span className="text-xs font-normal text-slate-400">/ mois</span></div>

            <ul className="space-y-3 text-xs text-slate-300 mb-8">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Qualité MP3 jusqu'à 320 kbps</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Fichiers vidéos jusqu'à 2 Go</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Extracteur d'URL réseaux sociaux</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Purge automatique après 1h</span></li>
            </ul>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold text-xs text-slate-300 transition-colors"
            >
              Offre Actuelle
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-b from-indigo-950/60 to-slate-900 border border-indigo-500/50 relative shadow-glow">
            <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-extrabold uppercase tracking-wider">
              RECOMMANDÉ
            </div>

            <h3 className="text-lg font-bold text-white mb-1 flex items-center space-x-2">
              <span>PRO Studio</span>
              <Zap className="w-4 h-4 text-amber-400 fill-current" />
            </h3>
            <p className="text-xs text-indigo-300 mb-4">Pour les créateurs et utilisateurs intensifs</p>
            <div className="text-3xl font-extrabold text-white mb-6">4,99 € <span className="text-xs font-normal text-slate-400">/ mois</span></div>

            <ul className="space-y-3 text-xs text-slate-200 mb-8">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-400" /><span>Toutes les fonctionnalités gratuites</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-400" /><span>Conversion simultanée en lot (50 fichiers)</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-400" /><span>Priorité absolue & vitesse 5x plus rapide</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-indigo-400" /><span>Expérience sans aucune publicité</span></li>
            </ul>

            <button
              onClick={() => alert('Intégration du paiement Stripe/PayPal pour l\'abonnement PRO.')}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 font-bold text-xs text-white shadow-glow transition-all"
            >
              Passer à la version PRO (4,99 €)
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
