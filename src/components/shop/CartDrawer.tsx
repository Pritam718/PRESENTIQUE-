import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { PromoCodeBox } from './PromoCodeBox';
import { useStore } from '../../context/StoreContext';
import { BUSINESS_INFO } from '../../data/content';
import { formatINR } from '../../utils/format';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    cartSubtotal,
    giftWrapTotal,
    discountAmount,
    promoCode,
    updateCartQuantity,
    removeFromCart,
    toggleGiftWrapOnItem,
  } = useStore();

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, BUSINESS_INFO.freeShippingThreshold - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / BUSINESS_INFO.freeShippingThreshold) * 100);
  const estimatedTotal = Math.max(0, cartSubtotal + giftWrapTotal - discountAmount);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#2B1B17]/50 backdrop-blur-xs"
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className="animate-slide-in-right relative w-full max-w-md bg-[#FFFCFA] h-full shadow-2xl flex flex-col z-10"
        role="dialog"
        aria-label="Your Gift Bag"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#2B1B17]/10 bg-[#FFF8F4] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#5B1424]" />
            <h2 className="font-display text-xl font-bold text-[#2B1B17]">Your Gift Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-1.5 rounded-lg text-[#2B1B17] hover:bg-[#F6EBE4]"
            aria-label="Close gift bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {cart.length > 0 && (
          <div className="px-5 py-3 bg-[#F6EBE4]/65 border-b border-[#2B1B17]/10">
            <p className="text-xs font-medium text-[#2B1B17] mb-1.5">
              {remainingForFreeShipping === 0
                ? 'Unlocked Free Pan-India Delivery on your gifts!'
                : `Add ${formatINR(remainingForFreeShipping)} more for Free Pan-India Delivery`}
            </p>
            <div className="h-1.5 w-full rounded-full bg-[#2B1B17]/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#5B1424] to-[#D49B7E] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-[#F6EBE4] flex items-center justify-center mb-4">
                <Gift className="w-8 h-8 text-[#5B1424]" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#2B1B17]">
                Your gift bag is empty
              </h3>
              <p className="text-sm text-[#6B534B] mt-1 max-w-xs">
                Explore personalized hampers, glowing LED cubes, and keepsakes crafted to bring smiles.
              </p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B1B17] text-white text-sm font-medium hover:bg-[#442A24] transition-colors"
              >
                Explore Gifts <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartItemId}
                className="p-3.5 rounded-2xl border border-[#2B1B17]/10 bg-white shadow-2xs space-y-2.5"
              >
                <div className="flex gap-3">
                  <Link
                    to={`/shop/${item.slug}`}
                    onClick={closeCart}
                    className="w-20 h-20 rounded-xl overflow-hidden bg-[#F6EBE4] shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/shop/${item.slug}`}
                        onClick={closeCart}
                        className="text-sm font-semibold text-[#2B1B17] hover:text-[#5B1424] line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="text-[#6B534B] hover:text-[#5B1424] p-0.5"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#6B534B] mt-0.5">{item.variantLabel}</p>

                    {(item.personalization.customText || item.personalization.photoFileName) && (
                      <div className="mt-1.5 text-[11px] bg-[#FFF8F4] px-2 py-1 rounded-lg border border-[#D49B7E]/30 text-[#2B1B17] space-y-0.5">
                        {item.personalization.customText && (
                          <p className="truncate">
                            <span className="font-semibold">Note/Text:</span>{' '}
                            {item.personalization.customText}
                          </p>
                        )}
                        {item.personalization.photoFileName && (
                          <p className="truncate">
                            <span className="font-semibold">Photo:</span>{' '}
                            {item.personalization.photoFileName}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#2B1B17]/15 rounded-lg bg-[#FFF8F4]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartItemId, -1)}
                          className="p-1.5 text-[#2B1B17] hover:bg-[#F6EBE4] rounded-l-lg"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartItemId, 1)}
                          className="p-1.5 text-[#2B1B17] hover:bg-[#F6EBE4] rounded-r-lg"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-[#2B1B17]">
                        {formatINR(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Per-item Gift Wrap Toggle */}
                <label className="flex items-center justify-between text-xs pt-2 border-t border-[#2B1B17]/8 cursor-pointer">
                  <span className="text-[#6B534B] flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={item.personalization.giftWrap}
                      onChange={() => toggleGiftWrapOnItem(item.cartItemId)}
                      className="accent-[#5B1424] rounded"
                    />
                    Luxury Satin Ribbon Gift Wrap + Card
                  </span>
                  <span className="font-medium text-[#2B1B17]">+{formatINR(BUSINESS_INFO.giftWrapFee)}</span>
                </label>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#2B1B17]/10 bg-[#FFF8F4] space-y-3">
            <PromoCodeBox compact />
            <div className="space-y-1 text-sm pt-2 border-t border-[#2B1B17]/10">
              <div className="flex justify-between text-[#6B534B]">
                <span>Subtotal</span>
                <span>{formatINR(cartSubtotal)}</span>
              </div>
              {giftWrapTotal > 0 && (
                <div className="flex justify-between text-[#6B534B]">
                  <span>Luxury Gift Wrapping</span>
                  <span>{formatINR(giftWrapTotal)}</span>
                </div>
              )}
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Promo ({promoCode})</span>
                  <span>−{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base text-[#2B1B17] pt-1.5 border-t border-[#2B1B17]/10">
                <span>Estimated Total</span>
                <span>{formatINR(estimatedTotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={closeCart}
                className="text-center py-3 rounded-xl border border-[#2B1B17]/20 bg-white text-sm font-semibold text-[#2B1B17] hover:bg-[#F6EBE4] transition-colors"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={closeCart}
                className="text-center py-3 rounded-xl bg-[#2B1B17] text-white text-sm font-semibold hover:bg-[#442A24] transition-colors flex items-center justify-center gap-1.5"
              >
                Checkout <ArrowRight className="w-4 h-4 text-[#F0CFC0]" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
