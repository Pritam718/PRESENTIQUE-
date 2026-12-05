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
    <article className="group h-full bg-white rounded-2xl border border-[#2B1B17]/10 overflow-hidden shadow-[0_4px_20px_rgba(43,27,23,0.04)] hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(43,27,23,0.12)] hover:border-[#D49B7E]/80 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col">
      {/* Real Photograph Container */}
      <div className="card-shine relative aspect-[4/3] overflow-hidden bg-[#F6EBE4]">
        <Link to={`/shop/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500 ease-out"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B1B17]/40 via-transparent to-[#2B1B17]/10 opacity-75 group-hover:opacity-90 transition-opacity duration-300" />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex flex-wrap gap-1.5 max-w-[75%]">
          {product.badge && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#2B1B17]/88 backdrop-blur-md text-[#F0CFC0] text-[10px] sm:text-[11px] font-semibold tracking-wide border border-white/10 shadow-xs">
              {product.badge}
            </span>
          )}
          {pct > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-[#5B1424]/92 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-semibold shadow-xs">
              {pct}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`btn-press absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center backdrop-blur-md shadow-sm cursor-pointer ${
            saved
              ? 'bg-[#5B1424] text-white ring-2 ring-white/40'
              : 'bg-white/90 text-[#2B1B17] hover:bg-white hover:scale-105'
          }`}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform ${saved ? 'fill-current animate-heart-pop' : ''}`} />
        </button>

        {/* Personalizable Tag */}
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 sm:left-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFFCFA]/92 backdrop-blur-md text-[#2B1B17] text-[10px] font-semibold border border-[#D49B7E]/45 shadow-xs">
            <Sparkles className="w-2.5 h-2.5 text-[#D49B7E]" /> Personalizable
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6B534B] mb-1.5">
          <span className="font-semibold uppercase tracking-[0.14em] text-[10px] text-[#5B1424] truncate">
            {product.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#2B1B17] tabular-nums shrink-0 bg-[#FFF8F4] px-2 py-0.5 rounded-full border border-[#2B1B17]/8">
            <Star className="w-3 h-3 fill-[#D49B7E] text-[#D49B7E]" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="font-normal text-[11px] text-[#6B534B]">({product.reviewCount})</span>
          </span>
        </div>

        <Link to={`/shop/${product.slug}`} className="block">
          <h3 className="font-display text-lg sm:text-[1.22rem] font-bold text-[#2B1B17] group-hover:text-[#5B1424] transition-colors leading-[1.25] line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-[#6B534B] mt-1.5 line-clamp-2 leading-relaxed flex-1">
          {product.subtitle}
        </p>

        {/* Pricing */}
        <div className="mt-3.5 pt-3 border-t border-[#2B1B17]/8 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 tabular-nums shrink-0">
            <span className="text-base sm:text-lg font-bold text-[#2B1B17]">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="text-xs text-[#6B534B]/80 line-through">
                {formatINR(product.mrp)}
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-800 font-medium min-w-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" aria-hidden="true" />
            <span className="truncate">Ships in {product.dispatchDays.split(' (')[0]}</span>
          </span>
        </div>

        {/* Actions */}
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <Link
            to={`/shop/${product.slug}`}
            className="btn-press text-center py-2.5 px-3 rounded-xl border border-[#2B1B17]/18 bg-[#FFF8F4]/60 text-xs font-semibold text-[#2B1B17] hover:bg-[#F7ECE6] hover:border-[#D49B7E]"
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
            className="btn-press group/btn inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#2B1B17] text-white text-xs font-semibold hover:bg-[#442A24] shadow-xs cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#F0CFC0] transition-transform group-hover/btn:-translate-y-0.5" />
            Quick Add
          </button>
        </div>
      </div>
    </article>
  );
};
