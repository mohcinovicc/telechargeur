import React from 'react';
import { BitrateOption } from '../types';
import { Sliders, Check } from 'lucide-react';

interface QualitySelectorProps {
  selectedBitrate: BitrateOption;
  onSelect: (bitrate: BitrateOption) => void;
  disabled?: boolean;
}

const BITRATES: Array<{ value: BitrateOption; label: string; subtext: string }> = [
  { value: '128', label: '128 kbps', subtext: 'Taille Réduite' },
  { value: '192', label: '192 kbps', subtext: 'Qualité Standard' },
  { value: '256', label: '256 kbps', subtext: 'Haute Qualité' },
  { value: '320', label: '320 kbps', subtext: 'Qualité Studio HD' },
];

export const QualitySelector: React.FC<QualitySelectorProps> = ({
  selectedBitrate,
  onSelect,
  disabled = false
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5 uppercase tracking-wider">
        <Sliders className="w-3.5 h-3.5 text-indigo-500" />
        <span>Qualité de Sortie Audio MP3</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {BITRATES.map((item) => {
          const isSelected = selectedBitrate === item.value;
          return (
            <button
              key={item.value}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(item.value)}
              className={`relative flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-200 ${
                disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
              } ${
                isSelected
                  ? 'bg-indigo-600/10 border-indigo-500 text-indigo-600 dark:text-indigo-300 shadow-glow'
                  : 'bg-slate-100/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              {isSelected && (
                <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-indigo-500 text-white flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" />
                </div>
              )}
              <span className="text-sm font-bold">{item.label}</span>
              <span className="text-[10px] opacity-75">{item.subtext}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
