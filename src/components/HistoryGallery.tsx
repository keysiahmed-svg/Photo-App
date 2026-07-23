import React from 'react';
import { HeadshotResult } from '../types';
import { Trash2, Heart, Download, Eye, Sparkles } from 'lucide-react';
import { MonthlyActivityChart } from './MonthlyActivityChart';

interface HistoryGalleryProps {
  history: HeadshotResult[];
  onSelectResult: (result: HeadshotResult) => void;
  onToggleFavorite: (id: string) => void;
  onDeleteResult: (id: string) => void;
  onClearHistory: () => void;
}

export const HistoryGallery: React.FC<HistoryGalleryProps> = ({
  history,
  onSelectResult,
  onToggleFavorite,
  onDeleteResult,
  onClearHistory,
}) => {
  if (history.length === 0) {
    return (
      <div className="bg-[#0d0d0f] border border-white/5 rounded-lg p-12 text-center backdrop-blur-sm space-y-6">
        <MonthlyActivityChart history={[]} />

        <div className="pt-6 border-t border-white/5">
          <div className="w-12 h-12 rounded-full bg-[#131315] text-[#c5a059] flex items-center justify-center mx-auto mb-3">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-white mb-1 uppercase tracking-wider">No Saved Portfolios Yet</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            Upload a casual selfie in the Studio tab and synthesize your first executive AI portrait.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0d0d0f] border border-white/5 rounded-lg p-5 md:p-6 backdrop-blur-sm space-y-5">
      {/* Monthly Activity Visualization using D3 */}
      <MonthlyActivityChart history={history} />

      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <div>
          <h2 className="text-xl font-serif font-light text-white">Executive Portrait Archive</h2>
          <p className="text-xs text-gray-400">Synthesized portfolio records ({history.length})</p>
        </div>
        <button
          onClick={onClearHistory}
          className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-medium cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear All
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {history.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-md overflow-hidden border border-white/5 bg-[#131315] aspect-square flex flex-col justify-end p-2 transition-all hover:border-[#c5a059]"
          >
            <img
              src={item.imageUrl}
              alt={item.styleName}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/20 to-transparent" />

            {/* Favorite Indicator Badge */}
            <button
              onClick={() => onToggleFavorite(item.id)}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-[#0a0a0b]/80 backdrop-blur-md text-gray-400 hover:text-rose-400 cursor-pointer z-10"
            >
              <Heart className={`w-3.5 h-3.5 ${item.isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>

            {/* Content & Hover overlay actions */}
            <div className="relative z-10">
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-sm bg-[#c5a059] text-[#0a0a0b] uppercase tracking-wider inline-block mb-1">
                {item.styleName}
              </span>
              <p className="text-[10px] text-gray-400 line-clamp-1">
                {new Date(item.timestamp).toLocaleDateString()}
              </p>
            </div>

            {/* Hover actions overlay */}
            <div className="absolute inset-0 bg-[#0a0a0b]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-xs z-20">
              <button
                onClick={() => onSelectResult(item)}
                className="p-2 rounded-sm bg-[#c5a059] text-[#0a0a0b] text-xs font-bold cursor-pointer shadow-md"
                title="View in Studio"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  const a = document.createElement('a');
                  a.href = item.imageUrl;
                  a.download = `Headshot-${item.styleName}-${item.id}.png`;
                  a.click();
                }}
                className="p-2 rounded-sm bg-[#1a1a1c] text-white text-xs font-semibold cursor-pointer border border-white/10"
                title="Download PNG"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDeleteResult(item.id)}
                className="p-2 rounded-sm bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-semibold cursor-pointer"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
