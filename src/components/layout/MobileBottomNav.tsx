import React from 'react';
import { NavLink } from 'react-router-dom';
import { Gift, Heart, Home, ShoppingBag, Store } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const MobileBottomNav: React.FC = () => {
  const { cartCount, wishlist, openCart } = useStore();

  const itemClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center gap-0.5 py-1.5 px-2 rounded-xl text-[11px] font-medium transition-colors ${
      isActive ? 'text-[#5B1424] font-semibold' : 'text-[#2B1B17]/75'
    }`;

  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFFCFA]/95 backdrop-blur-md border-t border-[#2B1B17]/12 shadow-[0_-6px_20px_rgba(11,34,64,0.06)] px-2 py-1 print:hidden"
      aria-label="Mobile bottom navigation"
    >
      <div className="grid grid-cols-5 items-center max-w-md mx-auto">
        <NavLink to="/" end className={itemClass}>
          <Home className="w-5 h-5" />
          <span>Home</span>
        </NavLink>

        <NavLink to="/shop" className={itemClass}>
          <Store className="w-5 h-5" />
          <span>Shop</span>
        </NavLink>

        <NavLink to="/custom-solutions" className={itemClass}>
          <div className="relative">
            <Gift className="w-5 h-5 text-[#D49B7E]" />
          </div>
          <span>Custom</span>
        </NavLink>

        <NavLink to="/wishlist" className={itemClass}>
          <div className="relative">
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#5B1424] text-white text-[9px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </div>
          <span>Saved</span>
        </NavLink>

        <button
          type="button"
          onClick={openCart}
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 px-2 rounded-xl text-[11px] font-medium text-[#2B1B17]"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#D49B7E] text-[#2B1B17] text-[9px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span>Bag</span>
        </button>
      </div>
    </nav>
  );
};
