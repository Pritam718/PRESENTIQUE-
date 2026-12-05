import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Gift,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORY_ITEMS } from '../../data/content';

export const Header: React.FC = () => {
  const { cartCount, wishlist, openCart, openWelcome } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-sm font-medium tracking-wide transition-colors py-1 ${
      isActive
        ? 'text-[#5B1424] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#D49B7E]'
        : 'text-[#2B1B17]/85 hover:text-[#2B1B17]'
    }`;

  return (
    <>
      {/* Top Announcement Marquee / Bar */}
      <div className="bg-[#2B1B17] text-[#FFF8F4] text-xs py-2 px-3 sm:px-4 overflow-hidden print:hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 min-w-0">
          <button
            type="button"
            onClick={openWelcome}
            className="truncate flex items-center gap-1.5 min-w-0 text-left hover:text-[#F0CFC0] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F0CFC0] shrink-0" />
            <span className="truncate">
              Crafted in Delhi • Code{' '}
              <strong className="text-[#F0CFC0] tracking-wider">PRESENT10</strong> for 10% off
            </span>
          </button>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-[#FFF8F4]/85">
            <span>Free Delivery above ₹1,499</span>
            <span className="text-[#D49B7E]">•</span>
            <Link to="/custom-solutions" className="hover:text-[#F0CFC0] underline underline-offset-2">
              Bulk &amp; Custom Orders
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header className="sticky top-0 z-40 bg-[#FFFCFA]/95 backdrop-blur-md border-b border-[#2B1B17]/10 shadow-xs overflow-x-clip print:hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-2">
          {/* Mobile Menu Trigger + Brand */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 -ml-1 rounded-xl text-[#2B1B17] hover:bg-[#F6EBE4] transition-colors shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/" className="flex items-center gap-2 group min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl overflow-hidden border border-[#D49B7E]/40 bg-white shadow-xs shrink-0">
                <img
                  src="/images/presentique-logo.jpg"
                  alt="PRESENTIQUE Logo"
                  className="w-full h-full object-contain p-0.5 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="leading-tight min-w-0">
                <span className="font-display text-[15px] sm:text-xl md:text-2xl font-bold tracking-wide text-[#2B1B17] block whitespace-nowrap">
                  PRESENTIQUE<sup className="text-[8px] font-sans ml-0.5">™</sup>
                </span>
                <span className="hidden sm:block text-[10px] tracking-[0.2em] uppercase text-[#5B1424] font-semibold">
                  Gifts • Prints • More
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 whitespace-nowrap" aria-label="Main navigation">
            <NavLink to="/shop" className={navLinkClass}>
              Shop All
            </NavLink>
            <NavLink to="/collections" className={navLinkClass}>
              Collections
            </NavLink>
            <NavLink
              to="/custom-solutions"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full border whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#5B1424] text-white border-[#5B1424]'
                    : 'border-[#D49B7E]/60 bg-[#FFF8F4] text-[#2B1B17] hover:border-[#5B1424] hover:text-[#5B1424]'
                }`
              }
            >
              <Gift className="w-3.5 h-3.5 text-[#D49B7E] shrink-0" />
              Custom Solutions
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              Our Story
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Desktop Search + Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center bg-[#F6EBE4]/80 border border-[#2B1B17]/12 rounded-full px-3 py-1.5 w-44 xl:w-60 focus-within:border-[#D49B7E] focus-within:bg-white transition-all"
            >
              <Search className="w-4 h-4 text-[#6B534B] shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gifts..."
                className="bg-transparent border-none outline-none text-sm px-2 w-full text-[#2B1B17] placeholder:text-[#6B534B]/75"
                aria-label="Search gifts"
              />
            </form>

            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              className="md:hidden p-1.5 rounded-full text-[#2B1B17] hover:bg-[#F6EBE4] transition-colors"
              aria-label="Search gifts"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/wishlist"
              className="relative p-1.5 sm:p-2 rounded-full text-[#2B1B17] hover:bg-[#F6EBE4] transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#5B1424] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              className="relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full bg-[#2B1B17] text-[#FFF8F4] hover:bg-[#442A24] transition-colors shadow-xs cursor-pointer"
              aria-label="Open gift bag"
            >
              <ShoppingBag className="w-4 h-4 text-[#F0CFC0] shrink-0" />
              <span className="hidden sm:inline text-xs font-semibold tracking-wide">Bag</span>
              <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#D49B7E] text-[#2B1B17] text-[11px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Mobile Search Bar */}
        {mobileSearchOpen && (
          <div className="md:hidden border-t border-[#2B1B17]/10 px-4 py-3 bg-[#FFF8F4]">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <div className="flex-1 flex items-center bg-white border border-[#2B1B17]/15 rounded-xl px-3 py-2">
                <Search className="w-4 h-4 text-[#6B534B]" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search hampers, cubes, covers..."
                  className="bg-transparent border-none outline-none text-sm px-2 w-full"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#2B1B17] text-white text-sm font-medium"
              >
                Go
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#2B1B17]/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="animate-slide-in-left relative w-80 max-w-[85vw] bg-[#FFFCFA] h-full shadow-2xl flex flex-col overflow-y-auto z-10">
            <div className="p-5 border-b border-[#2B1B17]/10 flex items-center justify-between bg-[#FFF8F4]">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/presentique-logo.jpg"
                  alt="PRESENTIQUE"
                  className="w-9 h-9 rounded-lg object-contain bg-white border border-[#D49B7E]/40"
                />
                <div>
                  <p className="font-display text-lg font-bold text-[#2B1B17]">PRESENTIQUE™</p>
                  <p className="text-[11px] text-[#5B1424] font-medium">Present More Happiness</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-[#2B1B17] hover:bg-[#F6EBE4]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-6 flex-1">
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#6B534B] mb-2">
                  Explore
                </p>
                {[
                  { to: '/', label: 'Home' },
                  { to: '/shop', label: 'All Personalized Gifts' },
                  { to: '/collections', label: 'Curated Collections' },
                  { to: '/custom-solutions', label: 'Custom & Bulk Solutions' },
                  { to: '/wishlist', label: 'Saved Wishlist' },
                  { to: '/about', label: 'Our Delhi Studio' },
                  { to: '/contact', label: 'Contact Us' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-medium text-[#2B1B17] hover:bg-[#F6EBE4]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#6B534B] mb-2.5">
                  Shop by Category
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {CATEGORY_ITEMS.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 p-2 rounded-xl border border-[#2B1B17]/8 hover:bg-[#FFF8F4]"
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#2B1B17]">{cat.name}</p>
                        <p className="text-[11px] text-[#6B534B] line-clamp-1">{cat.tagline}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#2B1B17]/10 bg-[#FFF8F4] text-xs text-[#6B534B]">
              <p className="font-semibold text-[#2B1B17]">Mahavir Enclave Gali No 7, Delhi 110045</p>
              <p className="mt-0.5">hellopresentique@gmail.com</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
