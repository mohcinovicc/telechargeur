import React from 'react';
import { Music, Heart, FileText } from 'lucide-react';

interface FooterProps {
  onOpenDonation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDonation }) => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800/80 text-slate-400 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-lg bg-indigo-600 text-white">
                <Music className="w-4 h-4" />
              </div>
              <span className="text-base font-extrabold text-white">Convertisseur MP3</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Le meilleur convertisseur MP3 gratuit pour convertir MP4 en MP3 rapidement avec le moteur FFmpeg.
            </p>
            <div className="text-[11px] text-slate-500">
              © {new Date().getFullYear()} Convertisseur MP3 SaaS. Tous droits réservés.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="font-bold text-slate-200 uppercase tracking-wider text-[11px] mb-3">Navigation Rapide</div>
            <ul className="space-y-2">
              <li><a href="#converter" className="hover:text-indigo-400 transition-colors">Convertir MP4 en MP3</a></li>
              <li><a href="#features" className="hover:text-indigo-400 transition-colors">Fonctionnalités</a></li>
              <li><a href="#platforms" className="hover:text-indigo-400 transition-colors">Plateformes Vidéo</a></li>
              <li><a href="#faq" className="hover:text-indigo-400 transition-colors">FAQ & Aide</a></li>
            </ul>
          </div>

          {/* SEO & Legal Links */}
          <div>
            <div className="font-bold text-slate-200 uppercase tracking-wider text-[11px] mb-3">SEO & Légal</div>
            <ul className="space-y-2">
              <li><a href="/sitemap.xml" target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-colors flex items-center space-x-1"><FileText className="w-3 h-3" /><span>Plan du Site (Sitemap)</span></a></li>
              <li><a href="/robots.txt" target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-colors flex items-center space-x-1"><FileText className="w-3 h-3" /><span>Fichier Robots.txt</span></a></li>
              <li><span className="text-slate-500">Politique de Confidentialité</span></li>
              <li><span className="text-slate-500">Conditions d'Utilisation</span></li>
            </ul>
          </div>

          {/* Community & Support */}
          <div>
            <div className="font-bold text-slate-200 uppercase tracking-wider text-[11px] mb-3">Soutenir le Projet</div>
            <p className="text-xs text-slate-400 mb-3">
              Aidez-nous à maintenir ce convertisseur MP3 gratuit et accessible à tous.
            </p>
            <button
              onClick={onOpenDonation}
              className="px-4 py-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20 font-semibold text-xs flex items-center space-x-1.5 transition-colors"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Faire un Don</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
          <span>Convertisseur MP3 Sécurisé • Chiffrement TLS 256-bit</span>
          <span>Développé avec React, Tailwind CSS & Framer Motion</span>
        </div>
      </div>
    </footer>
  );
};
