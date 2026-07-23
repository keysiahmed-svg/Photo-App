import React from 'react';
import { OUTFIT_OPTIONS, LIGHTING_OPTIONS, EXPRESSION_OPTIONS } from '../data/presets';
import { CustomAdjustments, AspectRatio } from '../types';
import { Shirt, Sun, Smile, Crop, Sliders, Sparkles, Layers, Mic, MicOff, AlertCircle } from 'lucide-react';
import { useVoiceDictation } from '../hooks/useVoiceDictation';

interface StudioControlsProps {
  adjustments: CustomAdjustments;
  onChangeAdjustments: (newAdjustments: CustomAdjustments) => void;
}

export const StudioControls: React.FC<StudioControlsProps> = ({
  adjustments,
  onChangeAdjustments,
}) => {
  const currentOutfit = OUTFIT_OPTIONS.find(o => o.id === adjustments.outfitId) || OUTFIT_OPTIONS[0];

  const updateField = <K extends keyof CustomAdjustments>(field: K, value: CustomAdjustments[K]) => {
    onChangeAdjustments({
      ...adjustments,
      [field]: value,
    });
  };

  const { isListening, isSupported, error: dictationError, toggleListening } = useVoiceDictation({
    onTranscript: (spokenText) => {
      if (spokenText) {
        updateField('customPrompt', spokenText);
      }
    },
  });

  const handleOutfitChange = (outfitId: string) => {
    const selectedOutfit = OUTFIT_OPTIONS.find(o => o.id === outfitId);
    const defaultColor = selectedOutfit?.colorVariants[0] || 'Classic';
    onChangeAdjustments({
      ...adjustments,
      outfitId,
      outfitColor: defaultColor,
    });
  };

  return (
    <div className="bg-[#0d0d0f] border border-white/5 rounded-lg p-5 md:p-6 backdrop-blur-sm space-y-6">
      <div>
        <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] flex items-center gap-2">
          <span className="flex items-center justify-center w-5 h-5 rounded-sm bg-[#c5a059] text-[#0a0a0b] text-[10px] font-bold">3</span>
          Fine-Tune Synthesis Parameters
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Customize attire, key lighting direction, emotional tone, and frame geometry.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Outfit & Attire */}
        <div className="bg-[#131315] border border-white/5 rounded-md p-4 space-y-3">
          <label className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
            <Shirt className="w-4 h-4 text-[#c5a059]" /> Wardrobe & Garment
          </label>
          <div className="space-y-2">
            {OUTFIT_OPTIONS.map((outfit) => (
              <button
                key={outfit.id}
                type="button"
                onClick={() => handleOutfitChange(outfit.id)}
                className={`w-full text-left p-2.5 rounded-sm border text-xs transition-all cursor-pointer flex flex-col gap-0.5 ${
                  adjustments.outfitId === outfit.id
                    ? 'border-[#c5a059] bg-[#1a1a1c] text-white font-semibold'
                    : 'border-white/5 bg-[#0a0a0b]/60 hover:bg-[#1a1a1c] text-gray-300'
                }`}
              >
                <span>{outfit.name}</span>
                <span className="text-[10px] text-gray-400 font-normal">{outfit.description}</span>
              </button>
            ))}
          </div>

          {/* Color Variant Selector */}
          {currentOutfit.colorVariants.length > 0 && (
            <div className="pt-2 border-t border-white/5">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-gray-400 mb-1.5 block">
                Palette Variant:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {currentOutfit.colorVariants.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => updateField('outfitColor', color)}
                    className={`px-2.5 py-1 rounded-sm text-[11px] font-medium border transition-all cursor-pointer ${
                      adjustments.outfitColor === color
                        ? 'border-[#c5a059] bg-[#c5a059] text-[#0a0a0b] font-bold'
                        : 'border-white/5 bg-[#0a0a0b] text-gray-400 hover:text-white'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Studio Lighting */}
        <div className="bg-[#131315] border border-white/5 rounded-md p-4 space-y-3">
          <label className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
            <Sun className="w-4 h-4 text-[#c5a059]" /> Key Studio Lighting
          </label>
          <div className="space-y-2">
            {LIGHTING_OPTIONS.map((lighting) => (
              <button
                key={lighting.id}
                type="button"
                onClick={() => updateField('lightingId', lighting.id)}
                className={`w-full text-left p-2.5 rounded-sm border text-xs transition-all cursor-pointer flex flex-col gap-0.5 ${
                  adjustments.lightingId === lighting.id
                    ? 'border-[#c5a059] bg-[#1a1a1c] text-white font-semibold'
                    : 'border-white/5 bg-[#0a0a0b]/60 hover:bg-[#1a1a1c] text-gray-300'
                }`}
              >
                <span>{lighting.name}</span>
                <span className="text-[10px] text-gray-400 font-normal">{lighting.description}</span>
              </button>
            ))}
          </div>

          {/* Background Blur Depth */}
          <div className="pt-2 border-t border-white/5">
            <label className="text-[11px] uppercase tracking-wider font-semibold text-gray-400 mb-1.5 flex items-center gap-1">
              <Layers className="w-3 h-3 text-[#c5a059]" /> Backdrop Bokeh Depth:
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(['subtle', 'medium', 'deep'] as const).map((depth) => (
                <button
                  key={depth}
                  type="button"
                  onClick={() => updateField('blurDepth', depth)}
                  className={`py-1 text-[11px] font-medium capitalize rounded-sm border text-center transition-all cursor-pointer ${
                    adjustments.blurDepth === depth
                      ? 'border-[#c5a059] bg-[#c5a059] text-[#0a0a0b] font-bold'
                      : 'border-white/5 bg-[#0a0a0b] text-gray-400 hover:text-white'
                  }`}
                >
                  {depth}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Expression & Aspect Ratio */}
        <div className="bg-[#131315] border border-white/5 rounded-md p-4 space-y-3">
          <label className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
            <Smile className="w-4 h-4 text-[#c5a059]" /> Facial Expression & Demeanor
          </label>
          <div className="space-y-2">
            {EXPRESSION_OPTIONS.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => updateField('expressionId', exp.id)}
                className={`w-full text-left p-2.5 rounded-sm border text-xs transition-all cursor-pointer flex flex-col gap-0.5 ${
                  adjustments.expressionId === exp.id
                    ? 'border-[#c5a059] bg-[#1a1a1c] text-white font-semibold'
                    : 'border-white/5 bg-[#0a0a0b]/60 hover:bg-[#1a1a1c] text-gray-300'
                }`}
              >
                <span>{exp.name}</span>
                <span className="text-[10px] text-gray-400 font-normal">{exp.description}</span>
              </button>
            ))}
          </div>

          {/* Aspect Ratio Picker */}
          <div className="pt-2 border-t border-white/5">
            <label className="text-[11px] uppercase tracking-wider font-semibold text-gray-400 mb-1.5 flex items-center gap-1">
              <Crop className="w-3 h-3 text-[#c5a059]" /> Frame Aspect Geometry:
            </label>
            <div className="grid grid-cols-4 gap-1">
              {(['1:1', '3:4', '4:3', '16:9'] as AspectRatio[]).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => updateField('aspectRatio', ratio)}
                  className={`py-1 text-[11px] font-medium rounded-sm border text-center transition-all cursor-pointer ${
                    adjustments.aspectRatio === ratio
                      ? 'border-[#c5a059] bg-[#c5a059] text-[#0a0a0b] font-bold'
                      : 'border-white/5 bg-[#0a0a0b] text-gray-400 hover:text-white'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Retouching Intensity Controls */}
      <div className="bg-[#131315] border border-white/5 rounded-md p-4 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#c5a059]" /> AI Retouching & Beauty Intensity
          </label>
          <span className="text-[10px] px-2 py-0.5 rounded-sm bg-[#c5a059]/10 text-[#c5a059] font-bold uppercase tracking-wider border border-[#c5a059]/20">
            {adjustments.retouchIntensity === 'none'
              ? 'Raw Authentic'
              : adjustments.retouchIntensity === 'subtle'
              ? 'Subtle Polish'
              : adjustments.retouchIntensity === 'studio_high'
              ? 'Executive High-Key'
              : 'Balanced Studio Glow'}
          </span>
        </div>
        <p className="text-[11px] text-gray-400 leading-relaxed">
          Tones skin texture smoothing, under-eye brightening, and iris contrast tailored for executive headshots.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: 'none', label: 'Off / Raw', desc: 'Natural skin grain' },
            { id: 'subtle', label: 'Subtle', desc: 'Soft micro-pore polish' },
            { id: 'balanced', label: 'Balanced', desc: 'Studio standard glow' },
            { id: 'studio_high', label: 'Studio High', desc: 'Velvet glamour finish' },
          ].map((level) => {
            const isSelected = (adjustments.retouchIntensity || 'balanced') === level.id;
            return (
              <button
                key={level.id}
                type="button"
                onClick={() => updateField('retouchIntensity', level.id as any)}
                className={`p-2.5 rounded-sm border text-left transition-all cursor-pointer flex flex-col justify-between gap-1 ${
                  isSelected
                    ? 'bg-[#c5a059] text-[#0a0a0b] border-[#c5a059] shadow-md font-bold'
                    : 'bg-[#0a0a0b] text-gray-300 hover:text-white border-white/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{level.label}</span>
                  <div className={`w-2.5 h-2.5 rounded-full border ${isSelected ? 'bg-[#0a0a0b] border-[#0a0a0b]' : 'border-gray-500'}`} />
                </div>
                <span className={`text-[9px] ${isSelected ? 'text-[#0a0a0b]/80' : 'text-gray-400'}`}>
                  {level.desc}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Smart Features: Smart Upscaler & AI Background Removal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Smart Upscaler Toggle */}
        <div className="bg-[#131315] border border-white/5 rounded-md p-4 flex flex-col justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#c5a059]" /> Smart AI Upscaler
              </span>
              <span className="px-2 py-0.5 rounded-sm bg-[#c5a059]/10 text-[#c5a059] text-[9px] font-bold uppercase tracking-wider border border-[#c5a059]/20">
                300 DPI
              </span>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Optical neural restoration for 4K resolution, sharp iris definition, and pristine skin grain.
            </p>
          </div>

          <button
            type="button"
            onClick={() => updateField('smartUpscale', !adjustments.smartUpscale)}
            className={`px-4 py-2 rounded-sm border text-xs font-bold uppercase tracking-wider flex items-center justify-between cursor-pointer transition-all ${
              adjustments.smartUpscale
                ? 'bg-[#c5a059] text-[#0a0a0b] border-[#c5a059] shadow-md'
                : 'bg-[#0a0a0b] text-gray-400 hover:text-white border-white/10'
            }`}
          >
            <span>{adjustments.smartUpscale ? 'Upscaler Active' : 'Enable Upscaler'}</span>
            <div className={`w-3.5 h-3.5 rounded-full border transition-all ${adjustments.smartUpscale ? 'bg-[#0a0a0b] border-[#0a0a0b]' : 'border-gray-500'}`} />
          </button>
        </div>

        {/* AI Background Removal Toggle */}
        <div className="bg-[#131315] border border-white/5 rounded-md p-4 flex flex-col justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#c5a059]" /> AI Background Removal
              </span>
              <span className="px-2 py-0.5 rounded-sm bg-[#c5a059]/10 text-[#c5a059] text-[9px] font-bold uppercase tracking-wider border border-[#c5a059]/20">
                Alpha Cutout
              </span>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Isolate portrait subject on a clean transparent cutout backdrop for seamless compositing.
            </p>
          </div>

          <button
            type="button"
            onClick={() => updateField('removeBackground', !adjustments.removeBackground)}
            className={`px-4 py-2 rounded-sm border text-xs font-bold uppercase tracking-wider flex items-center justify-between cursor-pointer transition-all ${
              adjustments.removeBackground
                ? 'bg-[#c5a059] text-[#0a0a0b] border-[#c5a059] shadow-md'
                : 'bg-[#0a0a0b] text-gray-400 hover:text-white border-white/10'
            }`}
          >
            <span>{adjustments.removeBackground ? 'Cutout Active' : 'Remove Background'}</span>
            <div className={`w-3.5 h-3.5 rounded-full border transition-all ${adjustments.removeBackground ? 'bg-[#0a0a0b] border-[#0a0a0b]' : 'border-gray-500'}`} />
          </button>
        </div>
      </div>

      {/* Custom Refinement Overlay Prompt with Microphone API Voice Dictation */}
      <div className="bg-[#131315] border border-white/5 rounded-md p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <label htmlFor="custom-prompt-input" className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#c5a059]" /> Specific Studio Directives (Voice or Text)
          </label>
          <span className="text-[10px] text-gray-400 font-mono">
            {isListening ? '🎤 Listening...' : isSupported ? 'Speech API Ready' : 'Text Input Only'}
          </span>
        </div>
        <p className="text-[11px] text-gray-400">
          Describe desired adjustments by voice or typing (e.g. "wear navy suit, titanium eyeglasses, soft Rembrandt light").
        </p>

        <div className="relative flex items-center gap-2">
          <input
            id="custom-prompt-input"
            type="text"
            value={adjustments.customPrompt}
            onChange={(e) => updateField('customPrompt', e.target.value)}
            placeholder="e.g. Add subtle silver watch, charcoal tailored vest, soft window light..."
            className={`w-full bg-[#0a0a0b] border rounded-sm pl-3.5 pr-10 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors ${
              isListening ? 'border-[#c5a059] ring-1 ring-[#c5a059]/50' : 'border-white/10 focus:border-[#c5a059]'
            }`}
          />

          <button
            type="button"
            onClick={toggleListening}
            title={isListening ? 'Stop Voice Recording' : 'Describe adjustments using Microphone'}
            className={`absolute right-1.5 p-2 rounded-sm border transition-all cursor-pointer flex items-center justify-center ${
              isListening
                ? 'bg-rose-500 text-white border-rose-400 animate-pulse'
                : 'bg-[#131315] text-[#c5a059] hover:bg-[#c5a059] hover:text-[#0a0a0b] border-[#c5a059]/40'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
        </div>

        {isListening && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059] text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-ping" />
            <span>Recording live audio... Speak your custom headshot directives into your microphone.</span>
          </div>
        )}

        {dictationError && (
          <div className="flex items-center gap-2 p-2 rounded-sm bg-rose-500/10 border border-rose-500/30 text-rose-300 text-[11px]">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{dictationError}</span>
          </div>
        )}
      </div>
    </div>
  );
};
