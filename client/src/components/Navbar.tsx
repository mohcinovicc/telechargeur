import React from 'react';
import { Music, Sun, Moon, LayoutDashboard, Heart, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenDashboard: () => void;
  onOpenPricing: () => void;
  onOpenDonation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenDashboard,
  onOpenPricing,
  onOpenDonation
}) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-slate-900/80 border-b border-gray-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-glow group-hover:scale-105 transition-transform duration-300">
              <Music className="w-6 h-6 animate-pulse-slow" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Convertisseur MP3
              </span>
              <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 -mt-1 tracking-wider uppercase">
                Convertir MP4 en MP3 Gratuit
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#converter" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Convertisseur</a>
            <a href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Fonctionnalités</a>
            <a href="#platforms" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Plateformes</a>
            <a href="#faq" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">FAQ</a>
          </div>

          {/* Action Buttons & Controls */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenDashboard}
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all"
              title="Tableau de Bord Admin"
            >
              <LayoutDashboard className="w-4 h-4 text-indigo-500" />
              <span className="hidden sm:inline">Stats Admin</span>
            </button>

            <button
              onClick={onOpenPricing}
              className="flex items-center space-x-1 px-3 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-sm transition-all hover:scale-105"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>PRO</span>
            </button>

            <button
              onClick={onOpenDonation}
              className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 border border-rose-500/20 transition-all"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Soutenir</span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
              aria-label="Changer le thème"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
