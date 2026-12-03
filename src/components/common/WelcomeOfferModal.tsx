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
        className="fixed inset-0 bg-[#2B1B17]/70 backdrop-blur-sm"
        onClick={closeWelcome}
      />

      <div className="relative z-10 w-full max-w-2xl rounded-3xl overflow-hidden bg-[#FFFCFA] border-2 border-[#D49B7E]/70 shadow-[0_25px_70px_rgba(11,34,64,0.45)] grid grid-cols-1 md:grid-cols-12 animate-pop-in">
        <button
          type="button"
          onClick={closeWelcome}
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white text-[#2B1B17] hover:bg-[#F6EBE4] flex items-center justify-center shadow-md cursor-pointer transition-transform hover:scale-105"
          aria-label="Close welcome banner"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Real Product Photograph */}
        <div className="md:col-span-5 relative min-h-[210px] md:min-h-full bg-[#F6EBE4]">
          <img
            src="/images/signature-hamper.jpg"
            alt="PRESENTIQUE Signature Gift Hamper"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/90 via-[#2B1B17]/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full btn-gold-shimmer text-[#2B1B17] text-[10px] font-bold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3 h-3" /> Opening Privilege
            </span>
            <p className="font-['Dancing_Script'] text-2xl text-[#F0CFC0] mt-1">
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
              className="w-10 h-10 rounded-xl object-contain border border-[#D49B7E]/45 bg-white p-0.5 shadow-2xs"
            />
            <div>
              <p className="font-display text-lg font-bold text-[#2B1B17] leading-none">
                PRESENTIQUE™
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#5B1424] font-semibold mt-0.5">
                Delhi Personalization Studio
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1B17] leading-tight">
              Unwrap <span className="text-[#5B1424] italic">10% Off</span> Your First Custom Keepsake
            </h2>
            <p className="text-xs sm:text-sm text-[#6B534B] mt-2 leading-relaxed">
              Personalize glowing LED photo cubes, heirloom hampers, frames, and corporate kits with free design support &amp; Pan-India delivery.
            </p>
          </div>

          {/* Copyable Promo Code Pill */}
          <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-[#FFF8F4] border border-dashed border-[#D49B7E]">
            <div>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-[#6B534B]">
                Instant Welcome Code
              </p>
              <p className="text-base font-bold tracking-widest text-[#2B1B17]">PRESENT10</p>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2B1B17] text-white text-xs font-semibold hover:bg-[#442A24] cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#F0CFC0]" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#F0CFC0]" /> Copy Code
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
              Explore Trending Gifts <ArrowRight className="w-3.5 h-3.5 text-[#F0CFC0]" />
            </Link>
            <Link
              to="/custom-solutions"
              onClick={closeWelcome}
              className="py-3 px-4 rounded-full border border-[#2B1B17]/20 text-[#2B1B17] text-xs font-semibold hover:bg-[#FFF8F4] flex items-center justify-center gap-1.5 transition-colors"
            >
              <Gift className="w-3.5 h-3.5 text-[#D49B7E]" /> Custom Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
