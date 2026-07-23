import React, { useState, useEffect } from 'react';
import { Camera, Sparkles, Wand2, ShieldCheck, CheckCircle, ChevronLeft, ChevronRight, Lightbulb, Award, Shirt, UserCheck } from 'lucide-react';

interface GenerationProgressProps {
  styleName: string;
}

const PROGRESS_STEPS = [
  'Analyzing facial geometry & eye alignment...',
  'Extracting unique identity features & skin tones...',
  'Rendering studio backdrop & optical bokeh depth...',
  'Tailoring high-end professional wardrobe...',
  'Balancing softbox key lights & rim catchlights...',
  'Applying AI micro-texture skin polish...',
  'Finalizing high-resolution portrait output...'
];

interface ProTip {
  category: 'LinkedIn Strategy' | 'Attire & Styling' | 'Lighting & Framing' | 'Executive Presence';
  icon: any;
  title: string;
  advice: string;
  stat?: string;
}

const PRO_TIPS: ProTip[] = [
  {
    category: 'LinkedIn Strategy',
    icon: Award,
    title: 'Profile Engagement Lift',
    advice: 'Profiles with professional high-resolution studio headshots receive 21x more profile views and 9x more connection requests on LinkedIn.',
    stat: '+2,100% Views'
  },
  {
    category: 'Attire & Styling',
    icon: Shirt,
    title: 'Contrast & Tone Balance',
    advice: 'Dark navy or charcoal jackets combined with clean white or light blue collars create optimal visual separation against grey studio backdrops.',
    stat: 'Executive Fit'
  },
  {
    category: 'Lighting & Framing',
    icon: Lightbulb,
    title: 'Eye Catchlight Focus',
    advice: 'Rembrandt lighting introduces double catchlights in the eyes, conveying alertness, intelligence, and approachable warmth to recruiters.',
    stat: 'Optimum Polish'
  },
  {
    category: 'Executive Presence',
    icon: UserCheck,
    title: 'Micro-Smile Technique',
    advice: 'A subtle smile with gentle eye crinkling (the Duchenne smile) signals authentic confidence without appearing overly casual.',
    stat: 'Trust Signal'
  },
  {
    category: 'LinkedIn Strategy',
    icon: Award,
    title: 'Crop & Eye Level Rule',
    advice: 'Ensure your eyes sit along the top third horizontal rule. Circular crops on Zoom & Teams look best when face fills ~60% of the avatar.',
    stat: '60% Face Ratio'
  }
];

export const GenerationProgress: React.FC<GenerationProgressProps> = ({ styleName }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    // Increment progress steps
    const stepInterval = setInterval(() => {
      setStepIndex((prev) => (prev < PROGRESS_STEPS.length - 1 ? prev + 1 : prev));
    }, 2400);

    // Auto rotate pro tips every 4 seconds
    const tipInterval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % PRO_TIPS.length);
    }, 4000);

    // Timer counter
    const timerInterval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(stepInterval);
      clearInterval(tipInterval);
      clearInterval(timerInterval);
    };
  }, []);

  const progressPercentage = Math.round(((stepIndex + 1) / PROGRESS_STEPS.length) * 100);
  const currentTip = PRO_TIPS[tipIndex];
  const TipIcon = currentTip.icon;

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % PRO_TIPS.length);
  };

  const handlePrevTip = () => {
    setTipIndex((prev) => (prev - 1 + PRO_TIPS.length) % PRO_TIPS.length);
  };

  return (
    <div className="bg-[#0d0d0f] border border-[#c5a059]/30 rounded-lg p-6 md:p-8 max-w-xl mx-auto my-8 text-center backdrop-blur-md shadow-2xl relative overflow-hidden space-y-6">
      {/* Ambient background glow */}
      <div className="absolute -top-20 -left-20 w-40 h-40 bg-[#c5a059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#38bdf8]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Shutter Camera Animation */}
      <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-[#c5a059]/20 animate-ping opacity-25" />
        <div className="absolute inset-0 rounded-full border-2 border-[#c5a059]/40 border-t-[#c5a059] animate-spin" />
        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#c5a059] to-[#f2e2b0] flex items-center justify-center shadow-lg">
          <Camera className="w-7 h-7 text-[#0a0a0b]" />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-light font-serif tracking-wide text-white flex items-center justify-center gap-2">
          <Wand2 className="w-5 h-5 text-[#c5a059] animate-bounce" />
          Synthesizing {styleName}
        </h3>
        <p className="text-xs text-gray-400 mt-1">
          Our AI studio is preserving your facial likeness while generating a print-ready portrait ({elapsedSeconds}s)
        </p>
      </div>

      {/* Progress Bar & Percentage */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-[#c5a059] flex items-center gap-1.5 uppercase tracking-wider text-[11px] truncate max-w-[80%]">
            <Sparkles className="w-3.5 h-3.5 shrink-0" /> {PROGRESS_STEPS[stepIndex]}
          </span>
          <span className="text-gray-300 font-mono font-bold">{progressPercentage}%</span>
        </div>
        <div className="w-full h-2.5 bg-[#131315] rounded-full overflow-hidden p-0.5 border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#c5a059] via-[#f2e2b0] to-[#c5a059] rounded-full transition-all duration-700 ease-out shadow-sm"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Steps List checklist */}
      <div className="grid grid-cols-2 gap-2 text-left bg-[#131315] p-3.5 rounded-md border border-white/5">
        {PROGRESS_STEPS.slice(0, 6).map((step, idx) => {
          const isDone = idx < stepIndex;
          const isCurrent = idx === stepIndex;
          return (
            <div key={step} className="flex items-center gap-2 text-[11px]">
              {isDone ? (
                <CheckCircle className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
              ) : isCurrent ? (
                <div className="w-3.5 h-3.5 rounded-full border-2 border-[#c5a059] border-t-transparent animate-spin shrink-0" />
              ) : (
                <div className="w-3.5 h-3.5 rounded-full border border-white/10 shrink-0" />
              )}
              <span className={`truncate ${isDone ? 'text-gray-300 font-medium' : isCurrent ? 'text-[#c5a059] font-bold' : 'text-gray-500'}`}>
                {step.split('...')[0]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Interactive Pro Photographer Advice Banner */}
      <div className="bg-[#131315] border border-[#c5a059]/30 rounded-md p-4 text-left space-y-2 relative transition-all">
        <div className="flex items-center justify-between pb-2 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-sm bg-[#c5a059]/10 text-[#c5a059] text-[9px] font-bold uppercase tracking-wider border border-[#c5a059]/20 flex items-center gap-1">
              <TipIcon className="w-3 h-3" /> {currentTip.category}
            </span>
            <span className="text-xs font-bold text-white">{currentTip.title}</span>
          </div>

          <div className="flex items-center gap-1">
            {currentTip.stat && (
              <span className="text-[10px] font-bold font-mono text-[#38bdf8] mr-2">
                {currentTip.stat}
              </span>
            )}
            <button
              type="button"
              onClick={handlePrevTip}
              className="p-1 rounded-sm bg-[#0a0a0b] text-gray-400 hover:text-white border border-white/10 cursor-pointer"
              title="Previous Tip"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNextTip}
              className="p-1 rounded-sm bg-[#0a0a0b] text-gray-400 hover:text-white border border-white/10 cursor-pointer"
              title="Next Tip"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="text-xs text-gray-300 leading-relaxed font-sans">
          "{currentTip.advice}"
        </p>

        {/* Tip Indicator Dots */}
        <div className="flex justify-center gap-1.5 pt-1">
          {PRO_TIPS.map((_, i) => (
            <button
              key={i}
              onClick={() => setTipIndex(i)}
              className={`h-1 rounded-full transition-all cursor-pointer ${
                i === tipIndex ? 'w-4 bg-[#c5a059]' : 'w-1.5 bg-white/10 hover:bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
