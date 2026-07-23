import React, { useState } from 'react';
import { HeadshotResult } from '../types';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { SocialShareBar } from './SocialShareBar';
import { QualityScoreVisualizer } from './QualityScoreVisualizer';
import { Download, Sparkles, RefreshCw, Maximize2, Heart, Copy, SlidersHorizontal, Check, Eye, Columns, Mic, MicOff } from 'lucide-react';
import { useVoiceDictation } from '../hooks/useVoiceDictation';

interface ResultStudioProps {
  result: HeadshotResult;
  onRefine: (customPrompt: string) => void;
  onRegenerate: () => void;
  onToggleFavorite: (id: string) => void;
  isGenerating: boolean;
}

export const ResultStudio: React.FC<ResultStudioProps> = ({
  result,
  onRefine,
  onRegenerate,
  onToggleFavorite,
  isGenerating,
}) => {
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side' | 'full'>('slider');
  const [refinePrompt, setRefinePrompt] = useState('');
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const { isListening, isSupported, error: dictationError, toggleListening } = useVoiceDictation({
    onTranscript: (spokenText) => {
      if (spokenText) {
        setRefinePrompt(spokenText);
      }
    },
  });

  // Filter adjustments
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [warmth, setWarmth] = useState(0); // sepia / hue-rotate simulation
  const [showFilters, setShowFilters] = useState(false);

  const handleDownload = (format: 'png' | 'jpg') => {
    const link = document.createElement('a');
    link.href = result.imageUrl;
    link.download = `AuraStudio-Portrait-${result.styleName.replace(/\s+/g, '-')}-${Date.now()}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    try {
      const response = await fetch(result.imageUrl);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ [blob.type]: blob })
      ]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // Fallback: copy data URL
      navigator.clipboard.writeText(result.imageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (refinePrompt.trim()) {
      onRefine(refinePrompt.trim());
    }
  };

  const imageFilterStyle = {
    filter: `brightness(${brightness}%) contrast(${contrast}%) sepia(${warmth}%)`,
  };

  return (
    <div className="bg-[#0d0d0f] border border-white/5 rounded-lg p-5 md:p-6 backdrop-blur-sm space-y-6">
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-sm bg-[#c5a059]/10 text-[#c5a059] text-[10px] font-bold uppercase tracking-wider border border-[#c5a059]/30">
              {result.styleName}
            </span>
            <span className="text-xs text-gray-500">
              {new Date(result.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <h2 className="text-2xl font-light font-serif tracking-wide text-white mt-1">
            Synthesized Executive Portrait
          </h2>
        </div>

        {/* View Mode Switches */}
        <div className="flex items-center gap-1 bg-[#131315] p-1 rounded-sm border border-white/5">
          <button
            onClick={() => setViewMode('slider')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              viewMode === 'slider'
                ? 'bg-[#c5a059] text-[#0a0a0b] font-bold shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Comparison</span>
          </button>

          <button
            onClick={() => setViewMode('side-by-side')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              viewMode === 'side-by-side'
                ? 'bg-[#c5a059] text-[#0a0a0b] font-bold shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Dual View</span>
          </button>

          <button
            onClick={() => setViewMode('full')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              viewMode === 'full'
                ? 'bg-[#c5a059] text-[#0a0a0b] font-bold shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Full Framing</span>
          </button>
        </div>
      </div>

      {/* Main Image Display Area */}
      <div className="relative">
        {viewMode === 'slider' && (
          <div style={imageFilterStyle} className="transition-all duration-200">
            <BeforeAfterSlider
              originalImage={result.originalSelfieUrl}
              generatedImage={result.imageUrl}
              aspectRatio={result.aspectRatio}
              className="max-h-[520px] mx-auto"
            />
          </div>
        )}

        {viewMode === 'side-by-side' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg overflow-hidden border border-white/5 bg-[#131315] p-2 space-y-2">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block px-1">Source Selfie</span>
              <img
                src={result.originalSelfieUrl}
                alt="Original Selfie"
                className="w-full h-80 object-cover rounded-md"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-lg overflow-hidden border border-[#c5a059]/40 bg-[#131315] p-2 space-y-2 shadow-lg">
              <span className="text-[10px] font-bold text-[#c5a059] uppercase tracking-widest block px-1">Synthesized Persona</span>
              <img
                src={result.imageUrl}
                alt="AI Studio Headshot"
                style={imageFilterStyle}
                className="w-full h-80 object-cover rounded-md"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        )}

        {viewMode === 'full' && (
          <div className="relative rounded-lg overflow-hidden border border-white/5 bg-[#131315] max-w-lg mx-auto flex items-center justify-center p-2">
            <img
              src={result.imageUrl}
              alt="AI Studio Headshot"
              style={imageFilterStyle}
              className="w-full h-full object-cover rounded-md max-h-[500px]"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setIsFullscreen(true)}
              className="absolute top-4 right-4 p-2 bg-[#0a0a0b]/80 backdrop-blur-md rounded-sm text-white hover:bg-[#1a1a1c] border border-white/10 cursor-pointer"
              title="Fullscreen Lightbox"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Action Buttons Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[#131315] border border-white/5 rounded-md">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleDownload('png')}
            className="px-5 py-2.5 rounded-sm bg-[#c5a059] hover:bg-[#d4af37] text-[#0a0a0b] text-xs font-bold uppercase tracking-wider shadow-md flex items-center gap-2 cursor-pointer transition-all"
          >
            <Download className="w-4 h-4" /> Export High-Res PNG
          </button>
          <button
            onClick={() => handleDownload('jpg')}
            className="px-3.5 py-2.5 rounded-sm bg-[#1a1a1c] hover:bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-all"
          >
            JPG
          </button>
          <button
            onClick={handleCopy}
            className="px-3.5 py-2.5 rounded-sm bg-[#1a1a1c] hover:bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#c5a059]" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            onClick={() => onToggleFavorite(result.id)}
            className={`p-2.5 rounded-sm border text-xs font-bold flex items-center gap-1 cursor-pointer transition-all ${
              result.isFavorite
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                : 'bg-[#1a1a1c] text-gray-400 hover:text-white border-white/10'
            }`}
            title="Save to Portfolio Favorites"
          >
            <Heart className={`w-4 h-4 ${result.isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-3.5 py-2.5 rounded-sm border text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all ${
              showFilters
                ? 'bg-[#c5a059] text-[#0a0a0b] border-[#c5a059]'
                : 'bg-[#1a1a1c] text-gray-300 hover:bg-white/10 border-white/10'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Adjustments
          </button>
          <button
            onClick={onRegenerate}
            disabled={isGenerating}
            className="px-3.5 py-2.5 rounded-sm bg-[#1a1a1c] hover:bg-white/10 text-gray-300 border border-white/10 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} /> Variation
          </button>
        </div>
      </div>

      {/* Filter Touch-up Controls Bar (Collapsible) */}
      {showFilters && (
        <div className="p-4 bg-[#131315] border border-white/5 rounded-md space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white mb-1">
            <span>Tone & Luminance Adjustments</span>
            <button
              onClick={() => { setBrightness(100); setContrast(100); setWarmth(0); }}
              className="text-[10px] text-[#c5a059] hover:underline"
            >
              Reset Filters
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-gray-300">
            <div>
              <label className="flex items-center justify-between mb-1">
                <span>Brightness</span>
                <span className="text-gray-400 font-mono">{brightness}%</span>
              </label>
              <input
                type="range"
                min="70"
                max="130"
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full accent-[#c5a059] h-1.5 bg-[#0a0a0b] rounded-sm cursor-pointer"
              />
            </div>
            <div>
              <label className="flex items-center justify-between mb-1">
                <span>Contrast</span>
                <span className="text-gray-400 font-mono">{contrast}%</span>
              </label>
              <input
                type="range"
                min="70"
                max="130"
                value={contrast}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="w-full accent-[#c5a059] h-1.5 bg-[#0a0a0b] rounded-sm cursor-pointer"
              />
            </div>
            <div>
              <label className="flex items-center justify-between mb-1">
                <span>Warmth</span>
                <span className="text-gray-400 font-mono">{warmth}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="40"
                value={warmth}
                onChange={(e) => setWarmth(Number(e.target.value))}
                className="w-full accent-[#c5a059] h-1.5 bg-[#0a0a0b] rounded-sm cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* D3 Headshot Quality Score Analysis */}
      <QualityScoreVisualizer result={result} />

      {/* Social Media Export & Sharing */}
      <SocialShareBar result={result} onDownload={handleDownload} />

      {/* Prompt Refinement Box with Microphone Dictation */}
      <form onSubmit={handleRefineSubmit} className="p-4 bg-[#131315] border border-white/5 rounded-md space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#c5a059]" /> Refine Persona Directives (Voice or Text)
          </label>
          <span className="text-[10px] text-gray-400 font-mono">
            {isListening ? '🎤 Listening...' : isSupported ? 'Speech API Ready' : 'Text Input'}
          </span>
        </div>
        <p className="text-[11px] text-gray-400">
          Specify finer detail modifications by voice or typing (e.g. softer expression, charcoal tailored blazer, dark slate backdrop):
        </p>

        <div className="flex gap-2">
          <div className="relative flex-1 flex items-center">
            <input
              type="text"
              value={refinePrompt}
              onChange={(e) => setRefinePrompt(e.target.value)}
              placeholder="e.g. Make background dark corporate slate, wear dark navy tailored suit..."
              className={`w-full bg-[#0a0a0b] border rounded-sm pl-3.5 pr-10 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors ${
                isListening ? 'border-[#c5a059] ring-1 ring-[#c5a059]/50' : 'border-white/10 focus:border-[#c5a059]'
              }`}
            />
            <button
              type="button"
              onClick={toggleListening}
              title={isListening ? 'Stop Voice Recording' : 'Speak refinement directives'}
              className={`absolute right-1.5 p-1.5 rounded-sm border transition-all cursor-pointer flex items-center justify-center ${
                isListening
                  ? 'bg-rose-500 text-white border-rose-400 animate-pulse'
                  : 'bg-[#131315] text-[#c5a059] hover:bg-[#c5a059] hover:text-[#0a0a0b] border-[#c5a059]/40'
              }`}
            >
              {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
            </button>
          </div>

          <button
            type="submit"
            disabled={isGenerating || !refinePrompt.trim()}
            className="px-5 py-2.5 rounded-sm bg-[#c5a059] hover:bg-[#d4af37] disabled:opacity-50 text-[#0a0a0b] text-xs font-bold uppercase tracking-wider shadow-md flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            Synthesize
          </button>
        </div>

        {isListening && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059] text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-ping" />
            <span>Recording live audio... Speak your custom refinement directives clearly.</span>
          </div>
        )}

        {dictationError && (
          <p className="text-[11px] text-rose-400">{dictationError}</p>
        )}
      </form>

      {/* Lightbox Modal */}
      {isFullscreen && (
        <div 
          onClick={() => setIsFullscreen(false)}
          className="fixed inset-0 z-50 bg-[#0a0a0b]/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-lg border border-white/10 shadow-2xl">
            <img
              src={result.imageUrl}
              alt="Fullscreen AI Headshot"
              style={imageFilterStyle}
              className="w-full h-full object-contain max-h-[85vh] rounded-lg"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </div>
  );
};
