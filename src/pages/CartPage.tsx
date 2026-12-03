import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Minus, Plus, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO } from '../data/content';
import { formatINR } from '../utils/format';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    giftWrapTotal,
    discountAmount,
    promoCode,
    updateCartQuantity,
    removeFromCart,
    toggleGiftWrapOnItem,
    applyPromoCode,
    clearPromoCode,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const shippingFee =
    cartSubtotal === 0 || cartSubtotal >= BUSINESS_INFO.freeShippingThreshold
      ? 0
      : BUSINESS_INFO.standardShippingFee;
  const total = Math.max(0, cartSubtotal + giftWrapTotal - discountAmount + shippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
          Review Your Selection
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2240] mt-1">
          Your Gift Bag
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-16 px-6 rounded-3xl bg-white border border-[#0B2240]/10 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-[#F3ECE2] flex items-center justify-center mx-auto mb-4">
            <Gift className="w-8 h-8 text-[#5B1424]" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0B2240]">
            Your gift bag is empty
          </h2>
          <p className="text-sm text-[#57534E] mt-1.5">
            Start exploring our handcrafted hampers, LED photo cubes, frames, and personalized accessories.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B2240] text-white text-sm font-semibold"
          >
            Start Shopping <ArrowRight className="w-4 h-4 text-[#E2C27D]" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item.cartItemId}
                className="p-5 rounded-2xl bg-white border border-[#0B2240]/10 shadow-2xs flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to={`/product/${item.slug}`}
                  className="w-full sm:w-32 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden bg-[#F3ECE2] shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          to={`/product/${item.slug}`}
                          className="font-display text-xl font-bold text-[#0B2240] hover:text-[#5B1424]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#57534E] mt-0.5">{item.variantLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="p-1.5 text-[#57534E] hover:text-[#5B1424] cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {(item.personalization.customText ||
                      item.personalization.photoFileName ||
                      item.personalization.giftMessage) && (
                      <div className="mt-3 p-3 rounded-xl bg-[#FAF6F0] border border-[#C99E48]/35 text-xs space-y-1">
                        {item.personalization.customText && (
                          <p>
                            <strong className="text-[#0B2240]">Custom Print/Engraving:</strong>{' '}
                            {item.personalization.customText}
                          </p>
                        )}
                        {item.personalization.photoFileName && (
                          <p>
                            <strong className="text-[#0B2240]">Attached Photo:</strong>{' '}
                            {item.personalization.photoFileName}
                          </p>
                        )}
                        {item.personalization.giftMessage && (
                          <p>
                            <strong className="text-[#0B2240]">Card Message:</strong> “
                            {item.personalization.giftMessage}”
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#0B2240]/8 flex flex-wrap items-center justify-between gap-3">
                    <label className="inline-flex items-center gap-2 text-xs text-[#0B2240] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.personalization.giftWrap}
                        onChange={() => toggleGiftWrapOnItem(item.cartItemId)}
                        className="accent-[#5B1424]"
                      />
                      Ribbon Gift Wrap (+{formatINR(BUSINESS_INFO.giftWrapFee)}/ea)
                    </label>

                    <div className="flex items-center gap-4 ml-auto">
                      <div className="inline-flex items-center border border-[#0B2240]/15 rounded-lg bg-[#FAF6F0]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartItemId, -1)}
                          className="p-1.5 hover:bg-[#F3ECE2] rounded-l-lg cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartItemId, 1)}
                          className="p-1.5 hover:bg-[#F3ECE2] rounded-r-lg cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-base font-bold text-[#0B2240]">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 p-6 rounded-3xl bg-white border border-[#0B2240]/12 shadow-sm space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#0B2240]">Order Summary</h2>

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <label className="text-xs font-semibold text-[#0B2240] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#5B1424]" /> Have a Promo Code?
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Try PRESENT10 or HAPPY15"
                    className="flex-1 px-3 py-2 rounded-xl border border-[#0B2240]/15 text-xs outline-none uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#0B2240] text-white text-xs font-semibold cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoCode && (
                  <div className="flex items-center justify-between text-xs bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-lg">
                    <span>Applied: {promoCode}</span>
                    <button
                      type="button"
                      onClick={clearPromoCode}
                      className="hover:text-emerald-950 cursor-pointer"
                      aria-label="Remove promo"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
                {promoFeedback && !promoFeedback.ok && (
                  <p className="text-xs text-[#5B1424]">{promoFeedback.message}</p>
                )}
              </form>

              <div className="space-y-2.5 text-sm border-t border-[#0B2240]/10 pt-4">
                <div className="flex justify-between text-[#57534E]">
                  <span>Gift Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                {giftWrapTotal > 0 && (
                  <div className="flex justify-between text-[#57534E]">
                    <span>Luxury Gift Wrapping</span>
                    <span>{formatINR(giftWrapTotal)}</span>
                  </div>
                )}
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Promo Discount ({promoCode})</span>
                    <span>−{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#57534E]">
                  <span>Standard Shipping</span>
                  <span>
                    {shippingFee === 0 ? (
                      <strong className="text-emerald-700">FREE</strong>
                    ) : (
                      formatINR(shippingFee)
                    )}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg text-[#0B2240] pt-3 border-t border-[#0B2240]/10">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full py-3.5 rounded-full bg-[#0B2240] text-white text-sm font-semibold hover:bg-[#15345C] flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4 text-[#E2C27D]" />
              </Link>
              <Link
                to="/shop"
                className="block text-center text-xs font-semibold text-[#5B1424] hover:underline"
              >
                Continue Browsing Gifts
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
