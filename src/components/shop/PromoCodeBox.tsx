import React, { useState } from 'react';
import { CheckCircle2, Tag, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PROMO_CODES } from '../../data/content';
import { formatINR } from '../../utils/format';

interface PromoCodeBoxProps {
  compact?: boolean;
}

export const PromoCodeBox: React.FC<PromoCodeBoxProps> = ({ compact = false }) => {
  const {
    promoCode,
    discountAmount,
    cartSubtotal,
    applyPromoCode,
    clearPromoCode,
  } = useStore();

  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleApply = (codeToApply?: string) => {
    const code = (codeToApply ?? input).trim();
    if (!code) {
      setFeedback({ ok: false, message: 'Enter a coupon code (e.g. PRESENT10).' });
      return;
    }
    const res = applyPromoCode(code);
    setFeedback(res);
    if (res.ok) {
      setInput('');
    }
  };

  const handleRemove = () => {
    clearPromoCode();
    setFeedback(null);
  };

  const activeRule = promoCode ? PROMO_CODES[promoCode.toUpperCase()] : undefined;
  const needsMoreForActive =
    Boolean(promoCode && activeRule && cartSubtotal < activeRule.minSubtotal);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-[#2B1B17] flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5 text-[#5B1424]" /> Apply Coupon / Promo Code
        </label>
        {promoCode && discountAmount > 0 && (
          <span className="text-[11px] font-bold text-emerald-700">
            Saving {formatINR(discountAmount)}
          </span>
        )}
      </div>

      {/* Input + Apply Button (non-form div so safe inside Checkout <form>) */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (feedback) setFeedback(null);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleApply();
            }
          }}
          placeholder="Enter PRESENT10 or HAPPY15"
          aria-label="Coupon code"
          className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-[#2B1B17]/20 bg-white text-xs outline-none focus:border-[#2B1B17] uppercase tracking-wider"
        />
        <button
          type="button"
          onClick={() => handleApply()}
          className="px-4 py-2 rounded-xl bg-[#2B1B17] text-white text-xs font-semibold hover:bg-[#432B25] transition-colors cursor-pointer shrink-0"
        >
          Apply
        </button>
      </div>

      {/* Quick Available Coupons */}
      {!compact && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-[11px] text-[#6B534B]">Available:</span>
          {Object.entries(PROMO_CODES).map(([code, rule]) => {
            const isSelected = promoCode === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => (isSelected ? handleRemove() : handleApply(code))}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                    : 'bg-[#FFF8F4] border-[#D49B7E]/60 text-[#2B1B17] hover:border-[#5B1424]'
                }`}
                title={rule.label}
              >
                {code} ({rule.percent}% off{rule.minSubtotal > 500 ? ` ₹${rule.minSubtotal}+` : ''})
              </button>
            );
          })}
        </div>
      )}

      {/* Active Applied Badge */}
      {promoCode && (
        <div
          className={`flex items-center justify-between gap-2 text-xs px-3 py-2 rounded-xl border ${
            needsMoreForActive
              ? 'bg-amber-50 border-amber-300 text-amber-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            {needsMoreForActive && activeRule
              ? `${promoCode} saved — add ${formatINR(activeRule.minSubtotal - cartSubtotal)} more to activate`
              : `${promoCode} applied — ${formatINR(discountAmount)} off`}
          </span>
          <button
            type="button"
            onClick={handleRemove}
            className="p-0.5 hover:opacity-75 cursor-pointer"
            aria-label="Remove coupon"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Error / Info Feedback */}
      {feedback && !feedback.ok && (
        <p className="text-xs text-[#5B1424] font-medium">{feedback.message}</p>
      )}
    </div>
  );
};
