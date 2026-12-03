import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { ProductCard } from '../components/shop/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

export const WishlistPage: React.FC = () => {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
          Saved Keepsakes
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2240] mt-1">
          Your Wishlist ({savedProducts.length})
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="text-center py-16 px-6 rounded-3xl bg-white border border-[#0B2240]/10 max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-[#F3ECE2] flex items-center justify-center mx-auto mb-4">
            <Heart className="w-7 h-7 text-[#5B1424]" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0B2240]">
            No saved gifts yet
          </h2>
          <p className="text-sm text-[#57534E] mt-1.5">
            Tap the heart icon on any personalized gift to bookmark it for birthdays, anniversaries, or upcoming events.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B2240] text-white text-sm font-semibold"
          >
            Browse All Gifts <ArrowRight className="w-4 h-4 text-[#E2C27D]" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
