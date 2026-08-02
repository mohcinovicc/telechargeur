import React, { useState } from 'react';
import { X, Heart, Coffee } from 'lucide-react';
import { motion } from 'framer-motion';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose }) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(5);
  const [customAmount, setCustomAmount] = useState<string>('');

  if (!isOpen) return null;

  const handleDonate = () => {
    const amt = customAmount ? parseFloat(customAmount) : selectedAmount;
    alert(`Merci de soutenir le Convertisseur MP3 avec un don de ${amt} € !`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl my-8 text-center"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-4 rounded-full bg-rose-500/20 text-rose-500 w-fit mx-auto mb-4 border border-rose-500/30">
          <Heart className="w-8 h-8 fill-current" />
        </div>

        <h2 className="text-2xl font-extrabold text-white">Offrez-nous un Café</h2>
        <p className="text-xs text-slate-400 mt-2 mb-6">
          Notre Convertisseur MP3 est 100 % gratuit. Vos dons nous aident à couvrir les coûts de bande passante et de traitement de conversion des vidéos MP4 en MP3 !
        </p>

        <div className="grid grid-cols-3 gap-3 mb-4">
          {[3, 5, 10].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => { setSelectedAmount(amt); setCustomAmount(''); }}
              className={`p-3 rounded-xl font-bold text-sm border transition-all ${
                selectedAmount === amt && !customAmount
                  ? 'bg-rose-500 border-rose-400 text-white shadow-lg'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
              }`}
            >
              <Coffee className="w-4 h-4 mx-auto mb-1 opacity-80" />
              <span>{amt} €</span>
            </button>
          ))}
        </div>

        <div className="mb-6">
          <input
            type="number"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder="Montant Personnalisé (€)"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500 text-center"
          />
        </div>

        <button
          onClick={handleDonate}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 font-extrabold text-sm text-white shadow-lg transition-all"
        >
          FAIRE UN DON DE {customAmount || selectedAmount} € VIA STRIPE / PAYPAL
        </button>
      </motion.div>
    </div>
  );
};
