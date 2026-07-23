import React, { useState } from 'react';
import { PROFESSIONAL_ARCHETYPES, HEADSHOT_STYLES } from '../data/presets';
import { ProfessionalArchetype, HeadshotStyle, CustomAdjustments } from '../types';
import { Rocket, Scale, Palette, Stethoscope, Award, TrendingUp, Sparkles, Check, ArrowRight, Zap, Briefcase } from 'lucide-react';

interface ArchetypeSelectorProps {
  currentStyleId: string;
  currentAdjustments: CustomAdjustments;
  onApplyArchetype: (archetype: ProfessionalArchetype, style: HeadshotStyle, newAdjustments: CustomAdjustments) => void;
}

export const ArchetypeSelector: React.FC<ArchetypeSelectorProps> = ({
  currentStyleId,
  currentAdjustments,
  onApplyArchetype,
}) => {
  const [appliedArchetypeId, setAppliedArchetypeId] = useState<string | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Rocket':
        return <Rocket className="w-4 h-4 text-[#c5a059]" />;
      case 'Scale':
        return <Scale className="w-4 h-4 text-[#c5a059]" />;
      case 'Palette':
        return <Palette className="w-4 h-4 text-[#c5a059]" />;
      case 'Stethoscope':
        return <Stethoscope className="w-4 h-4 text-[#c5a059]" />;
      case 'Award':
        return <Award className="w-4 h-4 text-[#c5a059]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-4 h-4 text-[#c5a059]" />;
      default:
        return <Briefcase className="w-4 h-4 text-[#c5a059]" />;
    }
  };

  const handleSelect = (archetype: ProfessionalArchetype) => {
    // Find matching headshot style
    const matchedStyle = HEADSHOT_STYLES.find((s) => s.id === archetype.styleId) || HEADSHOT_STYLES[0];

    // Construct target adjustments
    const updatedAdjustments: CustomAdjustments = {
      ...currentAdjustments,
      outfitId: archetype.outfitId,
      outfitColor: archetype.outfitColor,
      lightingId: archetype.lightingId,
      expressionId: archetype.expressionId,
      retouchIntensity: archetype.retouchIntensity,
    };

    setAppliedArchetypeId(archetype.id);
    onApplyArchetype(archetype, matchedStyle, updatedAdjustments);

    setTimeout(() => {
      setAppliedArchetypeId(null);
    }, 3000);
  };

  return (
    <div className="bg-[#0d0d0f] border border-[#c5a059]/30 rounded-lg p-5 md:p-6 backdrop-blur-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/5">
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-sm bg-[#c5a059] text-[#0a0a0b] text-[10px] font-bold">
              <Zap className="w-3 h-3 fill-current" />
            </span>
            Professional Archetype 1-Click Presets
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Instantly auto-configure background, tailored attire, studio lighting, and expression for your industry.
          </p>
        </div>

        {appliedArchetypeId && (
          <div className="px-3 py-1.5 rounded-sm bg-[#c5a059]/20 border border-[#c5a059] text-[#c5a059] text-xs font-bold flex items-center gap-1.5 animate-fadeIn">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>Archetype Profile Applied!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {PROFESSIONAL_ARCHETYPES.map((arch) => {
          const isMatchedStyle = currentStyleId === arch.styleId && currentAdjustments.outfitId === arch.outfitId;
          const isJustApplied = appliedArchetypeId === arch.id;

          return (
            <div
              key={arch.id}
              className={`rounded-md border p-4 text-left transition-all flex flex-col justify-between gap-3 group relative overflow-hidden ${
                isJustApplied || isMatchedStyle
                  ? 'bg-[#131315] border-[#c5a059] ring-1 ring-[#c5a059]/50 shadow-lg'
                  : 'bg-[#131315] border-white/5 hover:border-white/20'
              }`}
            >
              {/* Header Badge */}
              <div className="flex items-center justify-between">
                <div className="w-7 h-7 rounded-sm bg-[#0a0a0b] border border-white/10 flex items-center justify-center">
                  {getIcon(arch.iconName)}
                </div>
                <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20">
                  {arch.badge}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white group-hover:text-[#c5a059] transition-colors flex items-center justify-between">
                  {arch.title}
                  {isMatchedStyle && <Check className="w-4 h-4 text-[#c5a059]" />}
                </h3>
                <p className="text-[10px] text-[#c5a059] font-medium">{arch.subtitle}</p>
                <p className="text-xs text-gray-400 leading-relaxed pt-1 line-clamp-2">
                  {arch.description}
                </p>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => handleSelect(arch)}
                className={`w-full py-2 px-3 rounded-sm text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  isJustApplied
                    ? 'bg-[#c5a059] text-[#0a0a0b]'
                    : isMatchedStyle
                    ? 'bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]/40 hover:bg-[#c5a059] hover:text-[#0a0a0b]'
                    : 'bg-[#0a0a0b] hover:bg-[#c5a059] text-gray-300 hover:text-[#0a0a0b] border border-white/10'
                }`}
              >
                <span>{isJustApplied ? 'Active Archetype' : 'Apply 1-Click Transformation'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
