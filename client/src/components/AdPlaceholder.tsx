import React from 'react';

interface AdPlaceholderProps {
  type?: 'leaderboard' | 'rectangle' | 'banner';
}

export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ type = 'leaderboard' }) => {
  return (
    <div className="w-full my-6 flex flex-col items-center justify-center">
      <div
        className={`w-full max-w-4xl border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl bg-slate-100/50 dark:bg-slate-900/40 p-4 text-center ${
          type === 'leaderboard' ? 'min-h-[90px]' : type === 'rectangle' ? 'min-h-[250px]' : 'min-h-[60px]'
        }`}
      >
        <div className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 mb-1">
          Advertisement • Google AdSense Space
        </div>
        {/* Google AdSense Script Integration Placeholder */}
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-0000000000000000"
          data-ad-slot="0000000000"
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
        <div className="text-xs text-slate-500 dark:text-slate-500 italic">
          High-performance non-intrusive ad slot reserved
        </div>
      </div>
    </div>
  );
};
