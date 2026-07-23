import React, { useState } from 'react';
import { Crown, Sparkles, Check, Zap, ShieldCheck, CreditCard, Lock, X } from 'lucide-react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubscribeSuccess: () => void;
  usageCount: number;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  onSubscribeSuccess,
  usageCount,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>('annual');
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardName, setCardName] = useState('Executive Member');

  if (!isOpen) return null;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onSubscribeSuccess();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0b]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-xl bg-[#0d0d0f] border border-[#c5a059]/40 rounded-lg p-6 md:p-8 shadow-2xl my-8 space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-sm bg-[#1a1a1c] text-gray-400 hover:text-white border border-white/10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Badge Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#c5a059]/10 text-[#c5a059] text-[10px] font-bold uppercase tracking-widest border border-[#c5a059]/30">
            <Crown className="w-3.5 h-3.5 text-[#c5a059]" /> Executive Atelier Pass
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-light text-white tracking-wide">
            Unlock Unlimited <span className="text-[#c5a059] italic">Studio Syntheses</span>
          </h2>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            You have used <strong className="text-white">{usageCount} / 2</strong> free trial headshot tool uses. Upgrade to Pro for unlimited 8K portraits and print-ready upscaling.
          </p>
        </div>

        {/* Pricing Tier Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Annual Plan */}
          <button
            type="button"
            onClick={() => setSelectedPlan('annual')}
            className={`relative p-4 rounded-md border text-left cursor-pointer transition-all ${
              selectedPlan === 'annual'
                ? 'bg-[#131315] border-[#c5a059] shadow-lg shadow-[#c5a059]/10'
                : 'bg-[#0a0a0b] border-white/5 hover:border-white/20'
            }`}
          >
            <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-sm bg-[#c5a059] text-[#0a0a0b] text-[9px] font-bold uppercase tracking-wider">
              Save 35%
            </span>
            <div className="text-xs uppercase tracking-wider font-bold text-white mb-1">Annual Atelier Pass</div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-serif font-bold text-[#c5a059]">$12</span>
              <span className="text-[10px] text-gray-400">/ mo ($149 billed yearly)</span>
            </div>
            <p className="text-[10px] text-gray-400 mt-2">Best value for executives, teams, & creators.</p>
          </button>

          {/* Monthly Plan */}
          <button
            type="button"
            onClick={() => setSelectedPlan('monthly')}
            className={`p-4 rounded-md border text-left cursor-pointer transition-all ${
              selectedPlan === 'monthly'
                ? 'bg-[#131315] border-[#c5a059] shadow-lg shadow-[#c5a059]/10'
                : 'bg-[#0a0a0b] border-white/5 hover:border-white/20'
            }`}
          >
            <div className="text-xs uppercase tracking-wider font-bold text-white mb-1">Monthly Pass</div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-serif font-bold text-white">$19</span>
              <span className="text-[10px] text-gray-400">/ month</span>
            </div>
            <p className="text-[10px] text-gray-400 mt-2">Flexible month-to-month access. Cancel anytime.</p>
          </button>
        </div>

        {/* Feature List */}
        <div className="bg-[#131315] border border-white/5 rounded-md p-4 space-y-2.5">
          <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-2">Pro Membership Features:</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
              <span>Unlimited 8K Headshot Syntheses</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
              <span>Smart AI 300 DPI Print Upscaler</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
              <span>All Executive Wardrobe Presets</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
              <span>Priority GPU Pipeline (&lt; 3 sec)</span>
            </div>
            <div className="flex items-center gap-2 sm:col-span-2">
              <Check className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
              <span>Full Commercial License for Web, Print & LinkedIn</span>
            </div>
          </div>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleSubscribe} className="space-y-3 pt-2 border-t border-white/5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">
                Name on Card
              </label>
              <input
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                required
                className="w-full bg-[#0a0a0b] border border-white/10 rounded-sm px-3 py-2 text-xs text-white focus:border-[#c5a059] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">
                Card Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  required
                  className="w-full bg-[#0a0a0b] border border-white/10 rounded-sm px-3 py-2 text-xs text-white pl-8 focus:border-[#c5a059] focus:outline-none"
                />
                <CreditCard className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 top-2.5" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3.5 rounded-sm bg-[#c5a059] hover:bg-[#d4af37] text-[#0a0a0b] font-bold text-xs uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <Zap className="w-4 h-4 animate-spin text-[#0a0a0b]" />
                <span>Processing Atelier Pass...</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5" />
                <span>Subscribe & Unlock Unlimited Pro Access ({selectedPlan === 'annual' ? '$149/yr' : '$19/mo'})</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-4 text-[10px] text-gray-500 pt-1">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-[#c5a059]" /> 256-Bit SSL Encrypted</span>
            <span>•</span>
            <span>Instant Access</span>
            <span>•</span>
            <span>Cancel Anytime</span>
          </div>
        </form>
      </div>
    </div>
  );
};
