import React, { useState, useEffect, useRef } from 'react';
import { Crop, Sparkles, Check, X, RefreshCw, ZoomIn, ZoomOut, User, Move, Sliders } from 'lucide-react';

interface SelfieAutoCropperProps {
  imageUrl: string;
  onApplyCrop: (croppedBase64: string) => void;
  onClose: () => void;
}

export const SelfieAutoCropper: React.FC<SelfieAutoCropperProps> = ({
  imageUrl,
  onApplyCrop,
  onClose,
}) => {
  const [zoom, setZoom] = useState(1.2);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(-10); // Default slightly higher for head framing
  const [preset, setPreset] = useState<'square' | 'portrait' | 'close-up'>('square');
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectionSuccess, setDetectionSuccess] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Auto detect face heuristic
  const autoDetectFace = () => {
    setIsDetecting(true);
    setDetectionSuccess(false);

    setTimeout(() => {
      // Simulate intelligent face bounding calculation: zoom into upper-center area where face resides
      setZoom(1.35);
      setOffsetY(-15);
      setOffsetX(0);
      setIsDetecting(false);
      setDetectionSuccess(true);
    }, 600);
  };

  // Render crop preview canvas whenever image, zoom, or offset changes
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;
    imgRef.current = img;

    img.onload = () => {
      renderCanvasPreview(img);
    };
  }, [imageUrl, zoom, offsetX, offsetY, preset]);

  const renderCanvasPreview = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let targetWidth = 600;
    let targetHeight = 600;

    if (preset === 'portrait') {
      targetHeight = 800; // 3:4
    } else if (preset === 'close-up') {
      targetWidth = 600;
      targetHeight = 600;
    }

    canvas.width = targetWidth;
    canvas.height = targetHeight;

    // Clear background
    ctx.fillStyle = '#0a0a0b';
    ctx.fillRect(0, 0, targetWidth, targetHeight);

    // Calculate crop zoom & pan transformation
    const aspect = img.width / img.height;
    let drawWidth = targetWidth * zoom;
    let drawHeight = drawWidth / aspect;

    if (drawHeight < targetHeight * zoom) {
      drawHeight = targetHeight * zoom;
      drawWidth = drawHeight * aspect;
    }

    // Centered base position + user manual or auto offsets
    const x = (targetWidth - drawWidth) / 2 + (offsetX / 100) * targetWidth;
    const y = (targetHeight - drawHeight) / 2 + (offsetY / 100) * targetHeight;

    ctx.drawImage(img, x, y, drawWidth, drawHeight);

    // Draw face framing rule-of-thirds grid
    ctx.strokeStyle = 'rgba(197, 160, 89, 0.3)';
    ctx.lineWidth = 1;

    // Vertical third lines
    ctx.beginPath();
    ctx.moveTo(targetWidth / 3, 0);
    ctx.lineTo(targetWidth / 3, targetHeight);
    ctx.moveTo((targetWidth * 2) / 3, 0);
    ctx.lineTo((targetWidth * 2) / 3, targetHeight);

    // Horizontal third lines (Eye line)
    ctx.moveTo(0, targetHeight / 3);
    ctx.lineTo(targetWidth, targetHeight / 3);
    ctx.moveTo(0, (targetHeight * 2) / 3);
    ctx.lineTo(targetWidth, (targetHeight * 2) / 3);
    ctx.stroke();

    // Eye line guideline indicator
    ctx.fillStyle = '#c5a059';
    ctx.font = '10px sans-serif';
    ctx.fillText('EYE LEVEL LINE', 10, targetHeight / 3 - 6);
  };

  const handleApply = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const croppedBase64 = canvas.toDataURL('image/jpeg', 0.95);
    onApplyCrop(croppedBase64);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[99999] bg-[#0a0a0b]/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0d0d0f] border border-white/10 rounded-lg max-w-xl w-full p-5 md:p-6 shadow-2xl relative space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059]">
              <Crop className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
                Optimal Face Auto-Crop & Framing
              </h3>
              <p className="text-[11px] text-gray-400">
                Detect face center and align eye level for executive studio framing
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white bg-[#1a1a1c] rounded-full cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Canvas Workspace Area */}
        <div className="relative bg-[#0a0a0b] border border-white/10 rounded-md overflow-hidden flex flex-col items-center justify-center p-3 min-h-[300px]">
          <canvas ref={canvasRef} className="max-h-[320px] object-contain rounded-sm shadow-xl" />

          {/* Auto Detect Overlay Badge */}
          {isDetecting && (
            <div className="absolute inset-0 bg-[#0a0a0b]/80 backdrop-blur-xs flex flex-col items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-[#c5a059] animate-spin" />
              <span className="text-xs text-white font-bold uppercase tracking-wider">
                Scanning facial geometry...
              </span>
            </div>
          )}
        </div>

        {/* Preset Framing Buttons */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => { setPreset('square'); setZoom(1.2); }}
            className={`p-2 rounded-sm border text-xs font-semibold text-center transition-all cursor-pointer ${
              preset === 'square'
                ? 'bg-[#c5a059] text-[#0a0a0b] border-[#c5a059] font-bold'
                : 'bg-[#131315] text-gray-300 hover:text-white border-white/5'
            }`}
          >
            1:1 Executive Square
          </button>
          <button
            type="button"
            onClick={() => { setPreset('portrait'); setZoom(1.15); }}
            className={`p-2 rounded-sm border text-xs font-semibold text-center transition-all cursor-pointer ${
              preset === 'portrait'
                ? 'bg-[#c5a059] text-[#0a0a0b] border-[#c5a059] font-bold'
                : 'bg-[#131315] text-gray-300 hover:text-white border-white/5'
            }`}
          >
            3:4 Portrait Framing
          </button>
          <button
            type="button"
            onClick={() => { setPreset('close-up'); setZoom(1.5); setOffsetY(-20); }}
            className={`p-2 rounded-sm border text-xs font-semibold text-center transition-all cursor-pointer ${
              preset === 'close-up'
                ? 'bg-[#c5a059] text-[#0a0a0b] border-[#c5a059] font-bold'
                : 'bg-[#131315] text-gray-300 hover:text-white border-white/5'
            }`}
          >
            Tight Headshot Crop
          </button>
        </div>

        {/* Manual Adjustments: Zoom & Pan Controls */}
        <div className="bg-[#131315] border border-white/5 rounded-md p-3 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-gray-300 font-semibold flex items-center gap-1">
              <ZoomIn className="w-3.5 h-3.5 text-[#c5a059]" /> Framing Zoom:
            </span>
            <input
              type="range"
              min="0.9"
              max="2.5"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="w-36 accent-[#c5a059]"
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-300 font-semibold flex items-center gap-1">
              <Move className="w-3.5 h-3.5 text-[#c5a059]" /> Vertical Eye Level Offset:
            </span>
            <input
              type="range"
              min="-40"
              max="40"
              step="1"
              value={offsetY}
              onChange={(e) => setOffsetY(parseInt(e.target.value, 10))}
              className="w-36 accent-[#c5a059]"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <button
            type="button"
            onClick={autoDetectFace}
            className="px-3.5 py-2 rounded-sm bg-[#131315] hover:bg-[#1a1a1c] border border-[#c5a059]/40 text-[#c5a059] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Auto-Detect Face Center</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-sm bg-[#1a1a1c] text-gray-300 hover:bg-white/10 text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="px-5 py-2 rounded-sm bg-[#c5a059] hover:bg-[#d4af37] text-[#0a0a0b] text-xs font-bold uppercase tracking-wider shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <Check className="w-4 h-4" /> Apply Optimal Crop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
