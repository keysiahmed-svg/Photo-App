import React, { useState, useRef } from 'react';
import { Upload, Camera, Sparkles, RefreshCw, CheckCircle2, UserCheck, AlertCircle, X, Crop } from 'lucide-react';
import { SAMPLE_SELFIES } from '../data/presets';
import { SampleSelfie } from '../types';
import { SelfieAutoCropper } from './SelfieAutoCropper';

interface SelfieUploadProps {
  selectedSelfie: string | null;
  onSelfieSelect: (base64Url: string) => void;
}

export const SelfieUpload: React.FC<SelfieUploadProps> = ({
  selectedSelfie,
  onSelfieSelect,
}) => {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Handle file drop / select
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (JPEG, PNG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        onSelfieSelect(event.target.result as string);
        setIsCropperOpen(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Open Webcam Stream
  const startCamera = async () => {
    setCameraError(null);
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setCameraError('Could not access camera. Please check camera permissions or upload an image file.');
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Mirror horizontally if front facing
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
        onSelfieSelect(dataUrl);
        setIsCropperOpen(true);
        stopCamera();
      }
    }
  };

  const handleSampleClick = async (sample: SampleSelfie) => {
    try {
      // Fetch sample image and convert to base64
      const res = await fetch(sample.imageUrl);
      const blob = await res.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          onSelfieSelect(reader.result as string);
          setIsCropperOpen(true);
        }
      };
      reader.readAsDataURL(blob);
    } catch (e) {
      // Direct assignment fallback
      onSelfieSelect(sample.imageUrl);
      setIsCropperOpen(true);
    }
  };

  return (
    <div className="bg-[#0d0d0f] border border-white/5 rounded-lg p-5 md:p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-sm bg-[#c5a059] text-[#0a0a0b] text-[10px] font-bold">1</span>
            Source Identity — Casual Selfie
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Evenly lit front-facing photos synthesize the highest optical fidelity.
          </p>
        </div>
        {selectedSelfie && (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-[#c5a059] bg-[#c5a059]/10 border border-[#c5a059]/30 px-2.5 py-1 rounded-sm uppercase tracking-wider text-[10px]">
            <CheckCircle2 className="w-3.5 h-3.5" /> Identity Locked
          </span>
        )}
      </div>

      {selectedSelfie ? (
        /* Selected Selfie Display */
        <div className="space-y-3">
          {/* Top Auto-Crop Action Callout */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-[#c5a059]/10 border border-[#c5a059]/40 p-3 rounded-md">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded bg-[#c5a059] text-[#0a0a0b]">
                <Crop className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="text-xs text-white font-bold">Face Auto-Crop & Eye Alignment</p>
                <p className="text-[11px] text-gray-300">Optimal framing recommended before AI synthesis</p>
              </div>
            </div>
            <button
              onClick={() => setIsCropperOpen(true)}
              className="px-3.5 py-1.5 rounded-sm bg-[#c5a059] hover:bg-[#d4af37] text-[#0a0a0b] text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md flex items-center justify-center gap-1.5 transition-all shrink-0"
            >
              <Crop className="w-3.5 h-3.5" /> Launch Auto-Cropper
            </button>
          </div>

          <div className="relative group rounded-lg overflow-hidden bg-[#131315] border border-white/10 aspect-[4/3] max-h-72 flex items-center justify-center">
            <img
              src={selectedSelfie}
              alt="Uploaded casual selfie"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            
            {/* Facial Framing Overlay Guide */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-36 h-48 border-2 border-[#c5a059]/50 border-dashed rounded-full flex flex-col items-center justify-center">
                <span className="text-[10px] text-[#c5a059] font-bold uppercase tracking-wider bg-[#0a0a0b]/80 px-2 py-0.5 rounded-sm backdrop-blur-xs">
                  Facial Center
                </span>
              </div>
            </div>

            {/* Hover Actions overlay */}
            <div className="absolute inset-0 bg-[#0a0a0b]/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-wrap items-center justify-center gap-2 p-4 backdrop-blur-xs">
              <button
                onClick={() => setIsCropperOpen(true)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#c5a059] hover:bg-[#d4af37] text-[#0a0a0b] text-xs font-bold uppercase tracking-wider shadow-lg transition-all cursor-pointer"
              >
                <Crop className="w-3.5 h-3.5" /> Auto-Crop Face
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#131315] hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-wider border border-white/10 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-gray-400" /> Replace
              </button>
              <button
                onClick={startCamera}
                className="flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#1a1a1c] hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-wider border border-white/10 transition-all cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 text-[#c5a059]" /> Webcam
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-400">
            <span className="flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-[#c5a059]" /> Facial geometry verified
            </span>
            <button
              onClick={() => setIsCropperOpen(true)}
              className="text-[#c5a059] hover:underline font-bold flex items-center gap-1 cursor-pointer"
            >
              <Crop className="w-3.5 h-3.5" /> Adjust Face Framing & Crop
            </button>
          </div>
        </div>
      ) : (
        /* Upload & Dropzone Area */
        <div className="space-y-4">
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
              dragOver
                ? 'border-[#c5a059] bg-[#c5a059]/10 scale-[0.99]'
                : 'border-white/10 hover:border-[#c5a059]/40 bg-[#131315] hover:bg-[#1a1a1c]'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/20 text-[#c5a059] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium text-white mb-1">
              Upload a casual selfie
            </p>
            <p className="text-xs text-gray-400 mb-4">
              RAW, JPG, or PNG up to 10MB. Standard phone camera photos work perfectly.
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                className="px-5 py-2.5 rounded-sm bg-[#c5a059] hover:bg-[#d4af37] text-[#0a0a0b] text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
              >
                Browse File
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); startCamera(); }}
                className="px-5 py-2.5 rounded-sm bg-[#1a1a1c] hover:bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Camera className="w-3.5 h-3.5 text-[#c5a059]" /> Use Webcam
              </button>
            </div>
          </div>

          {/* Sample Faces Row */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#c5a059]" /> Or test with sample casual selfies:
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SAMPLE_SELFIES.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => handleSampleClick(sample)}
                  className="group relative rounded-md overflow-hidden border border-white/5 hover:border-[#c5a059]/60 transition-all text-left bg-[#131315] aspect-square flex flex-col justify-end p-2 cursor-pointer"
                >
                  <img
                    src={sample.imageUrl}
                    alt={sample.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/30 to-transparent" />
                  <div className="relative z-10">
                    <p className="text-[11px] font-bold text-white leading-tight drop-shadow">{sample.name}</p>
                    <p className="text-[9px] text-gray-400 line-clamp-1">{sample.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Live Webcam Modal */}
      {isCameraOpen && (
        <div className="fixed inset-0 z-50 bg-[#0a0a0b]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0d0d0f] border border-white/10 rounded-lg max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={stopCamera}
              className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-white bg-[#1a1a1c] rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-1 flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#c5a059]" /> Live Studio Capture
            </h3>
            <p className="text-xs text-gray-400 mb-4">
              Look directly at the lens under bright room lighting.
            </p>

            {cameraError ? (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-md text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{cameraError}</span>
              </div>
            ) : (
              <div className="relative rounded-md overflow-hidden bg-black aspect-[4/3] mb-4 flex items-center justify-center border border-white/10">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover transform -scale-x-100"
                />
                
                {/* Oval framing aid */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-40 h-52 border-2 border-[#c5a059]/60 border-dashed rounded-full flex items-center justify-center">
                    <span className="text-[10px] text-[#c5a059] bg-[#0a0a0b]/80 px-2 py-0.5 rounded-sm font-bold uppercase tracking-widest">Center Face</span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={stopCamera}
                className="px-4 py-2 rounded-sm bg-[#1a1a1c] text-gray-300 hover:bg-white/10 text-xs uppercase tracking-wider font-bold cursor-pointer"
              >
                Cancel
              </button>
              {!cameraError && (
                <button
                  onClick={capturePhoto}
                  className="px-5 py-2 rounded-sm bg-[#c5a059] hover:bg-[#d4af37] text-[#0a0a0b] text-xs font-bold uppercase tracking-wider shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Camera className="w-4 h-4" /> Snap Photo
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Face Auto-Cropper Modal */}
      {isCropperOpen && selectedSelfie && (
        <SelfieAutoCropper
          imageUrl={selectedSelfie}
          onApplyCrop={(croppedBase64) => {
            onSelfieSelect(croppedBase64);
            setIsCropperOpen(false);
          }}
          onClose={() => setIsCropperOpen(false)}
        />
      )}
    </div>
  );
};
