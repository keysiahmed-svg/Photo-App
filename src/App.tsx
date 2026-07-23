import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SelfieUpload } from './components/SelfieUpload';
import { StyleSelector } from './components/StyleSelector';
import { ArchetypeSelector } from './components/ArchetypeSelector';
import { StudioControls } from './components/StudioControls';
import { GenerationProgress } from './components/GenerationProgress';
import { ResultStudio } from './components/ResultStudio';
import { HistoryGallery } from './components/HistoryGallery';
import { SubscriptionModal } from './components/SubscriptionModal';
import { HEADSHOT_STYLES, OUTFIT_OPTIONS, LIGHTING_OPTIONS, EXPRESSION_OPTIONS } from './data/presets';
import { HeadshotStyle, CustomAdjustments, HeadshotResult } from './types';
import { Wand2, AlertCircle, ArrowRight, Camera, Sparkles, CheckCircle2, ShieldCheck, RefreshCw } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'studio' | 'presets' | 'history'>('studio');
  const [selectedSelfie, setSelectedSelfie] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<HeadshotStyle>(HEADSHOT_STYLES[0]);
  
  const [adjustments, setAdjustments] = useState<CustomAdjustments>({
    outfitId: OUTFIT_OPTIONS[0].id,
    outfitColor: OUTFIT_OPTIONS[0].colorVariants[0],
    lightingId: LIGHTING_OPTIONS[0].id,
    expressionId: EXPRESSION_OPTIONS[0].id,
    blurDepth: 'medium',
    aspectRatio: '1:1',
    customPrompt: '',
    smartUpscale: true,
  });

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<HeadshotResult | null>(null);
  const [history, setHistory] = useState<HeadshotResult[]>([]);

  // Usage & Subscription State
  const [usageCount, setUsageCount] = useState<number>(() => {
    try {
      return parseInt(localStorage.getItem('aurastudio_usage_count') || '0', 10);
    } catch {
      return 0;
    }
  });

  const [isSubscribed, setIsSubscribed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('aurastudio_is_subscribed') === 'true';
    } catch {
      return false;
    }
  });

  const [isPaywallOpen, setIsPaywallOpen] = useState<boolean>(false);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('studiopro_headshot_history');
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
    } catch (e) {
      console.error('Failed to parse saved history:', e);
    }
  }, []);

  // Save history to localStorage
  const saveHistory = (newHistory: HeadshotResult[]) => {
    setHistory(newHistory);
    try {
      localStorage.setItem('studiopro_headshot_history', JSON.stringify(newHistory));
    } catch (e) {
      console.error('Failed to save history to localStorage:', e);
    }
  };

  const handleGenerateHeadshot = async (overrideAdjustments?: CustomAdjustments) => {
    if (!selectedSelfie) {
      alert('Please upload a casual selfie or choose a sample selfie first.');
      return;
    }

    // Check paywall rule: limit after 2 uses
    if (usageCount >= 2 && !isSubscribed) {
      setIsPaywallOpen(true);
      return;
    }

    const currentAdjustments = overrideAdjustments || adjustments;
    setIsGenerating(true);
    setGenerationError(null);

    try {
      const response = await fetch('/api/generate-headshot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          selfieBase64: selectedSelfie,
          styleId: selectedStyle.id,
          adjustments: currentAdjustments,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate headshot. Please try again.');
      }

      const newResult: HeadshotResult = {
        id: `hs-${Date.now()}`,
        imageUrl: data.imageUrl,
        originalSelfieUrl: selectedSelfie,
        styleName: selectedStyle.name,
        styleId: selectedStyle.id,
        promptUsed: data.promptUsed || '',
        timestamp: Date.now(),
        adjustments: { ...currentAdjustments },
        aspectRatio: currentAdjustments.aspectRatio,
        isFavorite: false,
      };

      setCurrentResult(newResult);
      saveHistory([newResult, ...history]);

      // Increment usage count and save
      const newCount = usageCount + 1;
      setUsageCount(newCount);
      try {
        localStorage.setItem('aurastudio_usage_count', newCount.toString());
      } catch (e) {
        console.error(e);
      }

      // If user reaches limit of 2 uses, prompt paywall offer
      if (newCount >= 2 && !isSubscribed) {
        setTimeout(() => {
          setIsPaywallOpen(true);
        }, 1500);
      }
      
      // Scroll to result view
      window.scrollTo({ top: 300, behavior: 'smooth' });
    } catch (err: any) {
      console.error('Headshot generation error:', err);
      setGenerationError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefine = (customPromptText: string) => {
    const updatedAdjustments = {
      ...adjustments,
      customPrompt: customPromptText,
    };
    setAdjustments(updatedAdjustments);
    handleGenerateHeadshot(updatedAdjustments);
  };

  const handleSubscribeSuccess = () => {
    setIsSubscribed(true);
    try {
      localStorage.setItem('aurastudio_is_subscribed', 'true');
    } catch (e) {
      console.error(e);
    }
    setIsPaywallOpen(false);
  };

  const handleToggleFavorite = (id: string) => {
    const updated = history.map(item => item.id === id ? { ...item, isFavorite: !item.isFavorite } : item);
    saveHistory(updated);
    if (currentResult && currentResult.id === id) {
      setCurrentResult({ ...currentResult, isFavorite: !currentResult.isFavorite });
    }
  };

  const handleDeleteResult = (id: string) => {
    const updated = history.filter(item => item.id !== id);
    saveHistory(updated);
    if (currentResult && currentResult.id === id) {
      setCurrentResult(updated[0] || null);
    }
  };

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear your saved headshots history?')) {
      saveHistory([]);
      setCurrentResult(null);
    }
  };

  const handleReset = () => {
    setActiveTab('studio');
    setSelectedSelfie(null);
    setCurrentResult(null);
    setGenerationError(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-gray-200 flex flex-col font-sans selection:bg-[#c5a059] selection:text-[#0a0a0b]">
      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        historyCount={history.length}
        onReset={handleReset}
        isSubscribed={isSubscribed}
        usageCount={usageCount}
        onOpenPaywall={() => setIsPaywallOpen(true)}
      />

      {/* Main Body Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Studio Hero Banner */}
        <div className="relative rounded-lg overflow-hidden bg-[#0d0d0f] border border-white/5 p-6 md:p-10 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c5a059]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#c5a059]/10 text-[#c5a059] text-[10px] font-bold uppercase tracking-widest border border-[#c5a059]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059] animate-pulse" /> AI Studio Atelier & Synthesis
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-light tracking-wide text-white leading-tight">
              Transform Casual Selfies into <span className="text-[#c5a059] italic font-normal">Executive AI Headshots</span>
            </h1>
            <p className="text-sm text-gray-400 leading-relaxed max-w-2xl">
              Craft bespoke corporate, technology, creative, or executive portraits in seconds. Preserve your authentic facial identity while elevating wardrobe, studio key lighting, and optical backdrop bokeh.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-medium text-gray-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059]" /> Exact Facial Likeness
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059]" /> 8 Curated Studio Environments
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059]" /> High-Res PNG & JPG Export
              </span>
            </div>
          </div>
        </div>

        {/* Tab View: Studio */}
        {activeTab === 'studio' && (
          <div className="space-y-8">
            {/* Display generated result first if exists */}
            {currentResult && !isGenerating && (
              <ResultStudio
                result={currentResult}
                onRefine={handleRefine}
                onRegenerate={() => handleGenerateHeadshot()}
                onToggleFavorite={handleToggleFavorite}
                isGenerating={isGenerating}
              />
            )}

            {/* Generation Progress Indicator */}
            {isGenerating && (
              <GenerationProgress styleName={selectedStyle.name} />
            )}

            {/* Error Message Alert */}
            {generationError && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-lg text-rose-300 text-xs flex items-center justify-between gap-3 shadow-lg">
                <div className="flex items-center gap-2.5">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  <span>{generationError}</span>
                </div>
                <button
                  onClick={() => handleGenerateHeadshot()}
                  className="px-3.5 py-1.5 rounded-sm bg-rose-600 text-white font-semibold flex items-center gap-1.5 hover:bg-rose-500 cursor-pointer text-xs"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Retry
                </button>
              </div>
            )}

            {/* 3 Step Studio Workflow */}
            <div className="space-y-6">
              {/* Step 1: Selfie Upload */}
              <SelfieUpload
                selectedSelfie={selectedSelfie}
                onSelfieSelect={(base64) => setSelectedSelfie(base64)}
              />

              {/* Professional Archetype 1-Click Presets */}
              <ArchetypeSelector
                currentStyleId={selectedStyle.id}
                currentAdjustments={adjustments}
                onApplyArchetype={(archetype, style, newAdjustments) => {
                  setSelectedStyle(style);
                  setAdjustments(newAdjustments);
                }}
              />

              {/* Step 2: Style Selector */}
              <StyleSelector
                selectedStyleId={selectedStyle.id}
                onSelectStyle={(style) => setSelectedStyle(style)}
              />

              {/* Step 3: Studio Fine-Tuning Controls */}
              <StudioControls
                adjustments={adjustments}
                onChangeAdjustments={(adj) => setAdjustments(adj)}
              />

              {/* Prominent Action Call to Action Button */}
              <div className="sticky bottom-6 z-30 pt-4">
                <div className="p-4 bg-[#0d0d0f]/95 backdrop-blur-xl border border-[#c5a059]/40 rounded-lg shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-4xl mx-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] shrink-0">
                      <Camera className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider font-bold text-white flex items-center gap-1.5">
                        Selected: <span className="text-[#c5a059]">{selectedStyle.name}</span>
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {selectedSelfie ? 'Selfie staged • Click to synthesize portrait' : 'Upload a casual selfie above to get started'}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleGenerateHeadshot()}
                    disabled={isGenerating || !selectedSelfie}
                    className={`px-8 py-3.5 rounded-sm font-bold text-xs uppercase tracking-wider shadow-xl flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
                      selectedSelfie && !isGenerating
                        ? 'bg-[#c5a059] hover:bg-[#d4af37] text-[#0a0a0b] hover:scale-[1.01] active:scale-[0.99]'
                        : 'bg-[#131315] text-gray-500 cursor-not-allowed border border-white/5'
                    }`}
                  >
                    <Wand2 className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                    <span>{isGenerating ? 'Developing Headshot...' : 'Synthesize AI Headshot'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab View: Style Catalog */}
        {activeTab === 'presets' && (
          <div className="space-y-6">
            <div className="bg-[#0d0d0f] border border-white/5 rounded-lg p-6 backdrop-blur-sm">
              <h2 className="text-2xl font-serif font-light text-white mb-1">Studio Style Catalog</h2>
              <p className="text-xs text-gray-400 mb-6">
                Explore our curated collection of professional backdrops and industry lighting presets.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {HEADSHOT_STYLES.map((style) => (
                  <div
                    key={style.id}
                    className="rounded-md overflow-hidden border border-white/5 bg-[#131315] p-5 space-y-4 hover:border-[#c5a059]/50 transition-all"
                  >
                    <div 
                      className="h-28 w-full rounded-sm relative overflow-hidden flex items-end p-3"
                      style={{ background: style.previewBg }}
                    >
                      <span className="text-sm font-bold text-white drop-shadow">{style.name}</span>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed">
                      {style.description}
                    </p>

                    <div className="pt-3 border-t border-white/5 space-y-1.5 text-xs">
                      <p className="text-[11px] font-semibold text-[#c5a059]">
                        Recommended Attire: <span className="text-gray-300 font-normal">{style.recommendedOutfit}</span>
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {style.tags.map((tag) => (
                          <span key={tag} className="text-[10px] px-2 py-0.5 rounded-sm bg-[#0a0a0b] text-gray-400 border border-white/5">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedStyle(style);
                        setActiveTab('studio');
                      }}
                      className="w-full py-2.5 rounded-sm bg-[#c5a059]/10 hover:bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]/30 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Select Style
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab View: Gallery */}
        {activeTab === 'history' && (
          <HistoryGallery
            history={history}
            onSelectResult={(res) => {
              setCurrentResult(res);
              setActiveTab('studio');
            }}
            onToggleFavorite={handleToggleFavorite}
            onDeleteResult={handleDeleteResult}
            onClearHistory={handleClearHistory}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0a0a0b] py-6 text-center text-xs text-gray-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#c5a059]" />
            <span>AuraStudio AI • High Precision Portraiture</span>
          </p>
          <p className="text-gray-600">
            Photos are processed via secure server-side proxy.
          </p>
        </div>
      </footer>
      {/* Subscription Paywall Modal */}
      <SubscriptionModal
        isOpen={isPaywallOpen}
        onClose={() => setIsPaywallOpen(false)}
        onSubscribeSuccess={handleSubscribeSuccess}
        usageCount={usageCount}
      />
    </div>
  );
}
