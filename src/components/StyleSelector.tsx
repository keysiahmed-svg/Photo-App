import React, { useState } from 'react';
import { HEADSHOT_STYLES } from '../data/presets';
import { HeadshotStyle } from '../types';
import { Check, Building2, Laptop, Sun, Award, Palette, Stethoscope, Scale, Moon, Sparkles } from 'lucide-react';

interface StyleSelectorProps {
  selectedStyleId: string;
  onSelectStyle: (style: HeadshotStyle) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({
  selectedStyleId,
  onSelectStyle,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Narratives' },
    { id: 'corporate', label: 'Executive & LinkedIn' },
    { id: 'tech', label: 'Modern Tech' },
    { id: 'creative', label: 'Editorial & Creative' },
    { id: 'executive', label: 'C-Suite Boardroom' },
    { id: 'healthcare', label: 'Healthcare & Clinical' },
    { id: 'legal', label: 'Legal & Advisory' },
  ];

  const filteredStyles = activeCategory === 'all'
    ? HEADSHOT_STYLES
    : HEADSHOT_STYLES.filter(s => s.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-4 h-4" />;
      case 'Laptop': return <Laptop className="w-4 h-4" />;
      case 'Sun': return <Sun className="w-4 h-4" />;
      case 'Award': return <Award className="w-4 h-4" />;
      case 'Palette': return <Palette className="w-4 h-4" />;
      case 'Stethoscope': return <Stethoscope className="w-4 h-4" />;
      case 'Scale': return <Scale className="w-4 h-4" />;
      case 'Moon': return <Moon className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-[#0d0d0f] border border-white/5 rounded-lg p-5 md:p-6 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-sm bg-[#c5a059] text-[#0a0a0b] text-[10px] font-bold">2</span>
            Visual Narrative & Atmosphere
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Choose an environment to synthesize your professional persona.
          </p>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-sm text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-[#c5a059] text-[#0a0a0b]'
                : 'bg-[#131315] hover:bg-[#1a1a1c] text-gray-300 border border-white/5'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Style Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredStyles.map((style) => {
          const isSelected = style.id === selectedStyleId;
          return (
            <button
              key={style.id}
              onClick={() => onSelectStyle(style)}
              className={`relative rounded-lg overflow-hidden border p-4 text-left transition-all cursor-pointer flex flex-col justify-between group ${
                isSelected
                  ? 'ring-2 ring-[#c5a059] border-transparent bg-[#131315]'
                  : 'border-white/5 bg-[#131315] hover:border-white/20'
              }`}
            >
              {/* Thumbnail background color bar */}
              <div 
                className="h-16 w-full rounded-md mb-3 relative overflow-hidden flex items-center justify-between px-3"
                style={{ background: style.previewBg }}
              >
                <div className="flex items-center gap-1.5 text-white font-medium text-xs drop-shadow">
                  {getIcon(style.iconName)}
                  <span className="truncate max-w-[130px]">{style.name}</span>
                </div>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-[#c5a059] text-[#0a0a0b] flex items-center justify-center shadow-md">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-[#c5a059] font-bold mb-1">
                  {style.category}
                </p>
                <p className="text-xs text-gray-300 leading-relaxed mb-3 line-clamp-2">
                  {style.description}
                </p>

                <div className="flex flex-wrap gap-1 mt-auto">
                  {style.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-sm bg-[#1a1a1c] text-gray-400 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
