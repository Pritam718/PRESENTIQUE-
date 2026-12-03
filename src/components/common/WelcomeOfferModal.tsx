import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, Copy, Gift, Sparkles, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const WelcomeOfferModal: React.FC = () => {
  const { isWelcomeOpen, closeWelcome, showToast } = useStore();
  const { pathname } = useLocation();
  const [copied, setCopied] = useState(false);

  // Show immediately on homepage load if not dismissed yet
  const shouldDisplay = isWelcomeOpen && pathname === '/';

  useEffect(() => {
    if (!shouldDisplay) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWelcome();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shouldDisplay, closeWelcome]);

  if (!shouldDisplay) return null;

  const handleCopyCode = () => {
    navigator.clipboard?.writeText('PRESENT10');
    setCopied(true);
    showToast('Promo code PRESENT10 copied!');
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to PRESENTIQUE"
    >
      <div
        className="fixed inset-0 bg-[#0B2240]/70 backdrop-blur-sm"
        onClick={closeWelcome}
      />

      <div className="relative z-10 w-full max-w-2xl rounded-3xl overflow-hidden bg-[#FFFDF9] border-2 border-[#C99E48]/70 shadow-[0_25px_70px_rgba(11,34,64,0.45)] grid grid-cols-1 md:grid-cols-12 animate-pop-in">
        <button
          type="button"
          onClick={closeWelcome}
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white text-[#0B2240] hover:bg-[#F3ECE2] flex items-center justify-center shadow-md cursor-pointer transition-transform hover:scale-105"
          aria-label="Close welcome banner"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Real Product Photograph */}
        <div className="md:col-span-5 relative min-h-[210px] md:min-h-full bg-[#F3ECE2]">
          <img
            src="/images/signature-hamper.jpg"
            alt="PRESENTIQUE Signature Gift Hamper"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/90 via-[#0B2240]/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full btn-gold-shimmer text-[#0B2240] text-[10px] font-bold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3 h-3" /> Opening Privilege
            </span>
            <p className="font-['Great_Vibes'] text-2xl text-[#E2C27D] mt-1">
              Present More Happiness
            </p>
          </div>
        </div>

        {/* Right Editorial Invitation */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/presentique-logo.jpg"
              alt="PRESENTIQUE"
              className="w-10 h-10 rounded-xl object-contain border border-[#C99E48]/45 bg-white p-0.5 shadow-2xs"
            />
            <div>
              <p className="font-display text-lg font-bold text-[#0B2240] leading-none">
                PRESENTIQUE™
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#5B1424] font-semibold mt-0.5">
                Delhi Personalization Studio
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2240] leading-tight">
              Unwrap <span className="text-[#5B1424] italic">10% Off</span> Your First Custom Keepsake
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-2 leading-relaxed">
              Personalize glowing LED photo cubes, heirloom hampers, frames, and corporate kits with free design support &amp; Pan-India delivery.
            </p>
          </div>

          {/* Copyable Promo Code Pill */}
          <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-[#FAF6F0] border border-dashed border-[#C99E48]">
            <div>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-[#57534E]">
                Instant Welcome Code
              </p>
              <p className="text-base font-bold tracking-widest text-[#0B2240]">PRESENT10</p>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2240] text-white text-xs font-semibold hover:bg-[#15345C] cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#E2C27D]" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#E2C27D]" /> Copy Code
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <Link
              to="/shop"
              onClick={closeWelcome}
              className="flex-1 py-3 px-4 rounded-full bg-[#5B1424] text-white text-xs font-semibold hover:bg-[#7A1E33] flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              Explore Trending Gifts <ArrowRight className="w-3.5 h-3.5 text-[#E2C27D]" />
            </Link>
            <Link
              to="/custom-solutions"
              onClick={closeWelcome}
              className="py-3 px-4 rounded-full border border-[#0B2240]/20 text-[#0B2240] text-xs font-semibold hover:bg-[#FAF6F0] flex items-center justify-center gap-1.5 transition-colors"
            >
              <Gift className="w-3.5 h-3.5 text-[#C99E48]" /> Custom Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
