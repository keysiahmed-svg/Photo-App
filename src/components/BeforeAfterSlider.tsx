import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  originalImage: string;
  generatedImage: string;
  aspectRatio?: string;
  className?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  originalImage,
  generatedImage,
  aspectRatio = '1:1',
  className = '',
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (isDragging && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  // Determine aspect ratio class
  const getAspectClass = () => {
    switch (aspectRatio) {
      case '3:4': return 'aspect-[3/4]';
      case '4:3': return 'aspect-[4/3]';
      case '16:9': return 'aspect-[16/9]';
      default: return 'aspect-square';
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={(e) => {
        setIsDragging(true);
        handleMove(e.clientX);
      }}
      onTouchStart={(e) => {
        setIsDragging(true);
        if (e.touches[0]) handleMove(e.touches[0].clientX);
      }}
      className={`relative rounded-lg overflow-hidden select-none cursor-ew-resize bg-[#0a0a0b] border border-white/10 ${getAspectClass()} ${className}`}
    >
      {/* Background Layer: Generated AI Headshot */}
      <img
        src={generatedImage}
        alt="AI Generated Headshot"
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />

      {/* Foreground Layer: Original Selfie (Clipped by sliderPosition) */}
      <div
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={originalImage}
          alt="Original Casual Selfie"
          className="absolute inset-0 w-full h-full object-cover max-w-none"
          style={{ width: containerRef.current?.clientWidth || '100%' }}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Labels */}
      <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-sm bg-[#0a0a0b]/80 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-gray-300 pointer-events-none">
        Original Casual Selfie
      </div>
      <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-sm bg-[#c5a059] backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-[#0a0a0b] pointer-events-none shadow-lg">
        Synthesized Portrait
      </div>

      {/* Slider Line Divider */}
      <div
        className="absolute inset-y-0 w-0.5 bg-[#c5a059] shadow-[0_0_12px_rgba(197,160,89,0.8)] z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Handle Knob */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#c5a059] text-[#0a0a0b] border-2 border-[#0a0a0b] shadow-xl flex items-center justify-center">
          <MoveHorizontal className="w-4 h-4 text-[#0a0a0b] stroke-[2.5]" />
        </div>
      </div>
    </div>
  );
};
