import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../types';
import { discountPercent, formatINR } from '../../utils/format';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);
  const pct = discountPercent(product.price, product.mrp);
  const defaultVariant =
    product.variants.find((v) => v.price === product.price) ?? product.variants[0];

  return (
    <article className="group bg-white rounded-2xl border border-[#0B2240]/10 overflow-hidden shadow-2xs hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#C99E48]/70 transition-all duration-300 flex flex-col">
      {/* Real Photograph Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F3ECE2]">
        <Link to={`/shop/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-full bg-[#0B2240]/90 backdrop-blur-xs text-[#E2C27D] text-[11px] font-semibold tracking-wide">
              {product.badge}
            </span>
          )}
          {pct > 0 && (
            <span className="px-2 py-1 rounded-full bg-[#5B1424]/90 text-white text-[11px] font-semibold">
              {pct}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-xs transition-all ${
            saved
              ? 'bg-[#5B1424] text-white'
              : 'bg-white/90 text-[#0B2240] hover:bg-white hover:scale-105'
          }`}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
        </button>

        {/* Personalizable Tag */}
        <div className="absolute bottom-2.5 left-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFFDF9]/92 text-[#0B2240] text-[10px] font-semibold border border-[#C99E48]/40 shadow-2xs">
            <Sparkles className="w-3 h-3 text-[#C99E48]" /> Personalizable
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] mb-1.5">
          <span className="font-medium uppercase tracking-wider text-[10px] text-[#5B1424]">
            {product.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#0B2240]">
            <Star className="w-3.5 h-3.5 fill-[#C99E48] text-[#C99E48]" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-[#57534E]">({product.reviewCount})</span>
          </span>
        </div>

        <Link to={`/shop/${product.slug}`} className="block">
          <h3 className="font-display text-xl font-bold text-[#0B2240] group-hover:text-[#5B1424] transition-colors leading-snug line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-[#57534E] mt-1 line-clamp-2 leading-relaxed flex-1">
          {product.subtitle}
        </p>

        {/* Pricing */}
        <div className="mt-4 pt-3 border-t border-[#0B2240]/8 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#0B2240]">{formatINR(product.price)}</span>
            {product.mrp > product.price && (
              <span className="text-xs text-[#57534E] line-through">
                {formatINR(product.mrp)}
              </span>
            )}
          </div>
          <span className="text-[11px] text-emerald-700 font-medium">
            Ships in {product.dispatchDays}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <Link
            to={`/shop/${product.slug}`}
            className="text-center py-2.5 px-3 rounded-xl border border-[#0B2240]/20 text-xs font-semibold text-[#0B2240] hover:bg-[#FAF6F0] transition-colors"
          >
            Personalize
          </Link>
          <button
            type="button"
            onClick={() =>
              addToCart(
                product,
                defaultVariant.label,
                defaultVariant.price,
                defaultVariant.mrp,
                1,
                { giftWrap: false }
              )
            }
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#0B2240] text-white text-xs font-semibold hover:bg-[#15345C] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#E2C27D]" />
            Quick Add
          </button>
        </div>
      </div>
    </article>
  );
};
