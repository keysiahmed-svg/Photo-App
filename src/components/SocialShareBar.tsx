import React, { useState } from 'react';
import { HeadshotResult } from '../types';
import { Share2, Linkedin, Twitter, Download, Copy, Check, ExternalLink, Sparkles, Image as ImageIcon, Camera, Instagram, Video, CircleDot, Square } from 'lucide-react';

interface SocialShareBarProps {
  result: HeadshotResult;
  onDownload: (format: 'png' | 'jpg') => void;
}

export const SocialShareBar: React.FC<SocialShareBarProps> = ({ result, onDownload }) => {
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showLinkedInGuide, setShowLinkedInGuide] = useState(false);
  const [exportingPlatform, setExportingPlatform] = useState<string | null>(null);

  const postCaption = `Excited to update my executive presence with a new AI studio headshot! 📸✨ Synthesized in ${result.styleName} style with #AuraStudio. #ProfessionalHeadshot #ExecutivePortrait #LinkedInProfile`;

  const handleCopyPostText = async () => {
    try {
      await navigator.clipboard.writeText(postCaption);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCopyImageLink = async () => {
    try {
      await navigator.clipboard.writeText(result.imageUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleLinkedInShare = () => {
    const shareUrl = window.location.href;
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setShowLinkedInGuide(true);
  };

  const handleTwitterShare = () => {
    const tweetText = `Upgraded my executive headshot with #AuraStudio AI! 📸✨ What do you think of this ${result.styleName} style?`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&hashtags=ExecutiveHeadshot,AIStudio`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Helper to generate platform-optimized headshot downloads using HTML5 Canvas
  const downloadPlatformOptimized = (type: 'linkedin' | 'instagram-post' | 'instagram-story' | 'zoom-square' | 'zoom-circular') => {
    setExportingPlatform(type);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = result.imageUrl;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let width = 800;
      let height = 800;
      let filename = `AuraStudio_Headshot_${type}_${Date.now()}.png`;

      if (type === 'linkedin') {
        width = 400;
        height = 400;
      } else if (type === 'instagram-post') {
        width = 1080;
        height = 1080;
      } else if (type === 'instagram-story') {
        width = 1080;
        height = 1920;
      } else if (type === 'zoom-square' || type === 'zoom-circular') {
        width = 800;
        height = 800;
      }

      canvas.width = width;
      canvas.height = height;

      if (type === 'instagram-story') {
        // Render blurred background fill
        ctx.filter = 'blur(20px)';
        ctx.drawImage(img, -200, -200, width + 400, height + 400);
        ctx.filter = 'none';

        // Add subtle dark gradient overlay for contrast
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, 'rgba(10, 10, 11, 0.4)');
        grad.addColorStop(1, 'rgba(10, 10, 11, 0.8)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Draw centered main square headshot
        const squareSize = 980;
        const offsetX = (width - squareSize) / 2;
        const offsetY = (height - squareSize) / 2;

        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 30;
        ctx.drawImage(img, offsetX, offsetY, squareSize, squareSize);
        ctx.restore();
      } else if (type === 'zoom-circular') {
        // Draw round clip circle
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, width / 2 - 4, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(img, 0, 0, width, height);

        // Add sleek gold ring border
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, width / 2 - 4, 0, Math.PI * 2);
        ctx.strokeStyle = '#c5a059';
        ctx.lineWidth = 8;
        ctx.stroke();
      } else {
        // Direct square draw
        ctx.drawImage(img, 0, 0, width, height);
      }

      // Convert canvas to download link
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setExportingPlatform(null);
    };

    img.onerror = () => {
      // Fallback direct download
      onDownload('png');
      setExportingPlatform(null);
    };
  };

  return (
    <div className="bg-[#131315] border border-white/5 rounded-md p-4 md:p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-sm bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059]">
            <Share2 className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-wider font-bold text-white">Social Export & Professional Distribution</h3>
            <p className="text-[11px] text-gray-400">Export platform-optimized crops or share directly to executive networks</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyPostText}
            className="px-3 py-1.5 rounded-sm bg-[#0a0a0b] border border-white/10 text-gray-300 hover:text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
          >
            {copiedText ? <Check className="w-3.5 h-3.5 text-[#c5a059]" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
            <span>{copiedText ? 'Caption Copied!' : 'Copy LinkedIn Draft'}</span>
          </button>
        </div>
      </div>

      {/* Direct Social Network Share Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        <button
          onClick={handleLinkedInShare}
          className="p-3 rounded-sm bg-[#0077b5]/10 border border-[#0077b5]/30 hover:bg-[#0077b5]/20 text-white transition-all text-left flex flex-col gap-1 cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#0077b5] group-hover:text-white transition-colors">
              <Linkedin className="w-4 h-4 fill-current" /> LinkedIn
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-white" />
          </div>
          <p className="text-[10px] text-gray-400 leading-tight">Post portrait or update professional profile picture</p>
        </button>

        <button
          onClick={handleTwitterShare}
          className="p-3 rounded-sm bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all text-left flex flex-col gap-1 cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold text-gray-200 group-hover:text-white">
              <Twitter className="w-4 h-4 fill-current" /> Twitter / X
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-white" />
          </div>
          <p className="text-[10px] text-gray-400 leading-tight">Tweet headshot with custom executive hashtag</p>
        </button>

        <button
          onClick={() => onDownload('png')}
          className="p-3 rounded-sm bg-[#c5a059]/10 border border-[#c5a059]/30 hover:bg-[#c5a059]/20 text-white transition-all text-left flex flex-col gap-1 cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#c5a059]">
              <Download className="w-4 h-4" /> Download 4K PNG
            </span>
            <span className="text-[9px] px-1.5 py-0.5 rounded-sm bg-[#c5a059] text-[#0a0a0b] font-bold">300 DPI</span>
          </div>
          <p className="text-[10px] text-gray-400 leading-tight">Print-ready original high-res lossless file</p>
        </button>

        <button
          onClick={handleCopyImageLink}
          className="p-3 rounded-sm bg-[#0a0a0b] border border-white/10 hover:bg-[#1a1a1c] text-white transition-all text-left flex flex-col gap-1 cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold text-gray-300 group-hover:text-white">
              {copiedLink ? <Check className="w-4 h-4 text-[#c5a059]" /> : <ImageIcon className="w-4 h-4 text-gray-400" />}
              {copiedLink ? 'Link Copied!' : 'Copy Image Link'}
            </span>
          </div>
          <p className="text-[10px] text-gray-400 leading-tight">Copy high-resolution image data string</p>
        </button>
      </div>

      {/* Platform-Optimized Downloads Suite */}
      <div className="pt-3 border-t border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" /> Platform-Optimized Export Presets
          </span>
          <span className="text-[10px] text-gray-400 font-mono">Auto-Framed Canvas</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {/* LinkedIn Profile */}
          <button
            onClick={() => downloadPlatformOptimized('linkedin')}
            disabled={exportingPlatform === 'linkedin'}
            className="p-2.5 rounded-sm bg-[#0a0a0b] border border-white/10 hover:border-[#0077b5] text-left transition-all flex flex-col gap-1 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-[#0077b5]">
              <Linkedin className="w-4 h-4 fill-current" />
              <span className="text-[9px] font-mono text-gray-400">400x400</span>
            </div>
            <span className="text-xs font-bold text-white group-hover:text-[#0077b5] transition-colors">LinkedIn Profile</span>
            <p className="text-[10px] text-gray-400">Standard 1:1 profile photo crop</p>
          </button>

          {/* Instagram Post */}
          <button
            onClick={() => downloadPlatformOptimized('instagram-post')}
            disabled={exportingPlatform === 'instagram-post'}
            className="p-2.5 rounded-sm bg-[#0a0a0b] border border-white/10 hover:border-pink-500 text-left transition-all flex flex-col gap-1 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-pink-500">
              <Instagram className="w-4 h-4" />
              <span className="text-[9px] font-mono text-gray-400">1080x1080</span>
            </div>
            <span className="text-xs font-bold text-white group-hover:text-pink-400 transition-colors">Instagram Feed</span>
            <p className="text-[10px] text-gray-400">High-res 1:1 square grid post</p>
          </button>

          {/* Instagram Story */}
          <button
            onClick={() => downloadPlatformOptimized('instagram-story')}
            disabled={exportingPlatform === 'instagram-story'}
            className="p-2.5 rounded-sm bg-[#0a0a0b] border border-white/10 hover:border-purple-500 text-left transition-all flex flex-col gap-1 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-purple-400">
              <Instagram className="w-4 h-4" />
              <span className="text-[9px] font-mono text-gray-400">1080x1920</span>
            </div>
            <span className="text-xs font-bold text-white group-hover:text-purple-400 transition-colors">Instagram Story</span>
            <p className="text-[10px] text-gray-400">9:16 vertical + ambient backdrop</p>
          </button>

          {/* Zoom Square Avatar */}
          <button
            onClick={() => downloadPlatformOptimized('zoom-square')}
            disabled={exportingPlatform === 'zoom-square'}
            className="p-2.5 rounded-sm bg-[#0a0a0b] border border-white/10 hover:border-blue-400 text-left transition-all flex flex-col gap-1 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-blue-400">
              <Square className="w-4 h-4" />
              <span className="text-[9px] font-mono text-gray-400">800x800</span>
            </div>
            <span className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">Zoom Square</span>
            <p className="text-[10px] text-gray-400">Full square meeting profile picture</p>
          </button>

          {/* Zoom Circular Avatar */}
          <button
            onClick={() => downloadPlatformOptimized('zoom-circular')}
            disabled={exportingPlatform === 'zoom-circular'}
            className="p-2.5 rounded-sm bg-[#0a0a0b] border border-white/10 hover:border-[#c5a059] text-left transition-all flex flex-col gap-1 cursor-pointer group"
          >
            <div className="flex items-center justify-between text-[#c5a059]">
              <CircleDot className="w-4 h-4 text-[#c5a059]" />
              <span className="text-[9px] font-mono text-[#c5a059]">800x800</span>
            </div>
            <span className="text-xs font-bold text-white group-hover:text-[#c5a059] transition-colors">Zoom Circular</span>
            <p className="text-[10px] text-gray-400">Masked circle PNG + Gold outline</p>
          </button>
        </div>
      </div>

      {showLinkedInGuide && (
        <div className="p-3 bg-[#0a0a0b] border border-[#0077b5]/30 rounded-sm space-y-1.5 text-xs animate-fadeIn">
          <div className="flex items-center justify-between text-[#0077b5] font-bold">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Quick LinkedIn Profile Update Tip
            </span>
            <button
              onClick={() => setShowLinkedInGuide(false)}
              className="text-[10px] text-gray-500 hover:text-white"
            >
              Dismiss
            </button>
          </div>
          <p className="text-gray-300 text-[11px] leading-relaxed">
            To set this headshot as your official LinkedIn profile photo: click <strong>LinkedIn Profile (400x400)</strong> export above, navigate to your LinkedIn Profile, click your photo icon, choose <strong>"Add photo"</strong>, and upload your new portrait.
          </p>
        </div>
      )}
    </div>
  );
};
