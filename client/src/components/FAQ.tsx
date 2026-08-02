import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    q: 'Comment utiliser ce convertisseur MP3 pour convertir MP4 en MP3 ?',
    a: 'Il vous suffit de glisser-déposer votre fichier vidéo MP4 dans la zone de conversion ou d’utiliser le bouton Parcourir. Sélectionnez le débit audio (bitrate) souhaité (jusqu’à 320 kbps) puis cliquez sur "CONVERTIR MP4 EN MP3". Une fois prêt, cliquez sur Télécharger.'
  },
  {
    q: 'Quels sont les formats vidéo pris en charge ?',
    a: 'Outre le format MP4, notre convertisseur MP3 gère les fichiers MOV, AVI, MKV, WEBM, FLV, WMV, M4V et 3GP jusqu’à une taille maximale de 2 Go.'
  },
  {
    q: 'Peut-on convertir une vidéo depuis une URL publique ?',
    a: 'Oui ! Cliquez sur l’onglet "Convertir depuis une URL", collez le lien de votre vidéo TikTok, Instagram, Facebook, X, Vimeo, Twitch, Reddit ou Pinterest, et l’extraction audio MP3 sera effectuée immédiatement.'
  },
  {
    q: 'Pourquoi les vidéos YouTube ne sont-elles pas prises en charge ?',
    a: 'Pour respecter la propriété intellectuelle et les conditions d’utilisation de YouTube, notre convertisseur MP3 bloque automatiquement les liens YouTube.'
  },
  {
    q: 'Pendant combien de temps mes fichiers sont-ils conservés ?',
    a: 'La protection de votre vie privée est notre priorité. Tous les fichiers vidéo téléversés et les fichiers MP3 convertis sont automatiquement et définitivement supprimés de nos serveurs après 1 heure.'
  },
  {
    q: 'Ce convertisseur MP3 est-il gratuit ?',
    a: 'Oui, notre outil est 100 % gratuit et illimité. Aucune inscription, ni carte bancaire n’est requise.'
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-500 text-xs font-semibold mb-3">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Foire Aux Questions (FAQ)</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Questions Fréquentes sur notre Convertisseur MP3
        </h2>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.q}
              className="border border-gray-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden transition-colors"
            >
              <button
                onClick={() => toggleAccordion(idx)}
                className="w-full p-5 text-left flex items-center justify-between font-bold text-slate-900 dark:text-white text-base focus:outline-none"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-indigo-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-gray-100 dark:border-slate-800/60 pt-3">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
