import React, { useEffect, useState } from 'react';
import { X, BarChart3, Globe, HardDrive, RefreshCw, Layers, TrendingUp, Activity } from 'lucide-react';
import { SystemStats } from '../types';
import { motion } from 'framer-motion';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data: SystemStats = await res.json();
        setStats(data);
      } else {
        throw new Error('Échec du chargement des statistiques');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchStats();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl my-8 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between pb-6 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white">Tableau de Bord & Statistiques Admin</h2>
              <p className="text-xs text-slate-400">Métriques d'utilisation du convertisseur MP3</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={fetchStats}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Actualiser les données"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {loading && !stats && (
          <div className="py-20 text-center text-slate-400 flex flex-col items-center">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-500 mb-2" />
            <span>Chargement des données analytiques...</span>
          </div>
        )}

        {error && (
          <div className="py-12 text-center text-rose-400">
            <p className="font-bold">Erreur de chargement</p>
            <p className="text-xs mt-1 opacity-80">{error}</p>
          </div>
        )}

        {stats && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
                  <span>Conversions Totales</span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                  {stats.totalConversions.toLocaleString()}
                </div>
                <div className="text-[10px] text-emerald-400 font-semibold mt-1">Total traité depuis le lancement</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
                  <span>Conversions du Jour</span>
                  <Activity className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-indigo-300 font-mono">
                  {stats.dailyConversions.toLocaleString()}
                </div>
                <div className="text-[10px] text-indigo-400 font-semibold mt-1">Dernières 24 heures</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
                  <span>Espace Stockage Utilisé</span>
                  <HardDrive className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-purple-300 font-mono">
                  {stats.storage.totalStorageMB} Mo
                </div>
                <div className="text-[10px] text-purple-400 font-semibold mt-1">Stockage temporaire actif</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
                  <span>État des Serveurs</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                </div>
                <div className="text-xl font-bold text-emerald-400 uppercase mt-1">Opérationnel</div>
                <div className="text-[10px] text-slate-400 font-mono mt-1">
                  Actif depuis : {Math.floor(stats.uptimeSeconds / 60)} min
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-800">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
                <span className="flex items-center space-x-1.5">
                  <HardDrive className="w-4 h-4 text-indigo-400" />
                  <span>Stockage Temporaire Serveur (Purge Automatique Toutes les Heures)</span>
                </span>
                <span>{stats.storage.totalStorageMB} Mo / 100 000 Mo</span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                  style={{ width: `${Math.max(1, (stats.storage.totalStorageMB / 100000) * 100)}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-800">
                <h3 className="text-sm font-bold text-slate-200 mb-4 flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  <span>Formats Vidéo les Plus Convertis</span>
                </h3>

                <div className="space-y-3">
                  {Object.entries(stats.formats).map(([fmt, count]) => {
                    const total = Object.values(stats.formats).reduce((a, b) => a + b, 1);
                    const pct = Math.round((count / total) * 100);
                    return (
                      <div key={fmt}>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className="text-slate-300">.{fmt.toLowerCase()}</span>
                          <span className="text-slate-400 font-mono">{count} ({pct}%)</span>
                        </div>
                        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-800">
                <h3 className="text-sm font-bold text-slate-200 mb-4 flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-emerald-400" />
                  <span>Top Répartition Géographique</span>
                </h3>

                <div className="space-y-2.5">
                  {stats.countries.map((item) => (
                    <div
                      key={item.country}
                      className="flex items-center justify-between p-2 rounded-lg bg-slate-800/60 text-xs font-medium"
                    >
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-indigo-400 font-bold">[{item.code}]</span>
                        <span className="text-slate-200">{item.country}</span>
                      </div>
                      <span className="font-mono text-slate-400 font-bold">{item.count.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
