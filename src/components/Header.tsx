import React from 'react';
import { Camera, Sparkles, History, Sliders, Image as ImageIcon, Crown } from 'lucide-react';

interface HeaderProps {
  activeTab: 'studio' | 'history' | 'presets';
  setActiveTab: (tab: 'studio' | 'history' | 'presets') => void;
  historyCount: number;
  onReset: () => void;
  isSubscribed?: boolean;
  usageCount?: number;
  onOpenPaywall?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  historyCount,
  onReset,
  isSubscribed = false,
  usageCount = 0,
  onOpenPaywall,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0d0d0f]/95 backdrop-blur-md border-b border-white/5 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <button 
          onClick={onReset}
          className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-sm bg-gradient-to-tr from-[#c5a059] to-[#f2e2b0] shadow-md group-hover:scale-105 transition-transform">
            <Camera className="w-5 h-5 text-[#0a0a0b]" />
            <Sparkles className="w-3 h-3 text-[#0a0a0b] absolute -top-1 -right-1" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl tracking-[0.2em] uppercase text-white font-light">
                Aura <span className="font-bold text-[#c5a059]">Studio</span>
              </span>
              <span className="px-2 py-0.5 text-[9px] font-bold tracking-[0.15em] uppercase rounded-sm bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/30">
                AI Synthesis
              </span>
            </div>
            <p className="text-[11px] text-gray-400 font-normal tracking-wide">Executive Portraiture & Synthesis</p>
          </div>
        </button>

        {/* Navigation Tabs & Subscription Badge */}
        <div className="flex items-center gap-3">
          <nav className="flex items-center gap-1 bg-[#131315] p-1 rounded-md border border-white/5">
            <button
              onClick={() => setActiveTab('studio')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-sm text-xs uppercase tracking-widest font-medium transition-all cursor-pointer ${
                activeTab === 'studio'
                  ? 'bg-[#c5a059] text-[#0a0a0b] font-bold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('presets')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-sm text-xs uppercase tracking-widest font-medium transition-all cursor-pointer ${
                activeTab === 'presets'
                  ? 'bg-[#c5a059] text-[#0a0a0b] font-bold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Narratives</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-sm text-xs uppercase tracking-widest font-medium transition-all cursor-pointer relative ${
                activeTab === 'history'
                  ? 'bg-[#c5a059] text-[#0a0a0b] font-bold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Portfolio</span>
              {historyCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 bg-[#c5a059] text-[#0a0a0b] text-[10px] font-bold rounded-full">
                  {historyCount}
                </span>
              )}
            </button>
          </nav>

          {/* Subscription Status or Upgrade Trigger */}
          {isSubscribed ? (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059] text-[10px] font-bold uppercase tracking-widest">
              <Crown className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>PRO ATELIER</span>
            </div>
          ) : (
            <button
              onClick={onOpenPaywall}
              className="px-3.5 py-2 rounded-sm bg-[#c5a059] hover:bg-[#d4af37] text-[#0a0a0b] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-md transition-all shrink-0"
            >
              <Crown className="w-3.5 h-3.5 text-[#0a0a0b]" />
              <span className="hidden sm:inline">Pro Upgrade ({usageCount}/2)</span>
              <span className="sm:hidden">PRO</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
