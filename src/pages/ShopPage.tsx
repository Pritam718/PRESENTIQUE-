import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { ProductCard } from '../components/shop/ProductCard';
import { CATEGORY_ITEMS, OCCASION_CARDS } from '../data/content';
import { PRODUCTS } from '../data/products';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const query = searchParams.get('q') ?? '';
  const selectedCategory = searchParams.get('category') ?? 'all';
  const selectedOccasion = searchParams.get('occasion') ?? 'all';
  const sort = (searchParams.get('sort') as SortOption) || 'featured';
  const maxPrice = Number(searchParams.get('maxPrice') ?? '4000');

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const clearAll = () => setSearchParams({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedOccasion !== 'all' && !p.occasions.includes(selectedOccasion as never))
        return false;
      if (p.price > maxPrice) return false;
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.categoryLabel} ${p.occasions.join(' ')} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, selectedCategory, selectedOccasion, maxPrice, sort]);

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-[#0B2240]">Refine Gifts</h2>
        <button
          type="button"
          onClick={clearAll}
          className="text-xs font-semibold text-[#5B1424] hover:underline cursor-pointer"
        >
          Reset All
        </button>
      </div>

      {/* Category */}
      <div>
        <p className="text-xs uppercase tracking-wider font-semibold text-[#57534E] mb-2.5">
          Category
        </p>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => updateParam('category', 'all')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0B2240] text-white'
                : 'hover:bg-[#F3ECE2] text-[#0B2240]'
            }`}
          >
            All Categories
          </button>
          {CATEGORY_ITEMS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateParam('category', cat.id)}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#0B2240] text-white'
                  : 'hover:bg-[#F3ECE2] text-[#0B2240]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <p className="text-xs uppercase tracking-wider font-semibold text-[#57534E] mb-2.5">
          Occasion
        </p>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => updateParam('occasion', 'all')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              selectedOccasion === 'all'
                ? 'bg-[#5B1424] text-white'
                : 'hover:bg-[#F3ECE2] text-[#0B2240]'
            }`}
          >
            All Occasions
          </button>
          {OCCASION_CARDS.map((card) => (
            <button
              key={card.occasion}
              type="button"
              onClick={() => updateParam('occasion', card.occasion)}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                selectedOccasion === card.occasion
                  ? 'bg-[#5B1424] text-white'
                  : 'hover:bg-[#F3ECE2] text-[#0B2240]'
              }`}
            >
              {card.occasion}
            </button>
          ))}
        </div>
      </div>

      {/* Budget Slider */}
      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="uppercase tracking-wider font-semibold text-[#57534E]">Max Budget</span>
          <span className="font-bold text-[#0B2240]">Up to ₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min={400}
          max={4000}
          step={100}
          value={maxPrice}
          onChange={(e) => updateParam('maxPrice', e.target.value)}
          className="w-full accent-[#5B1424]"
        />
      </div>

      {/* Custom Solution Promo */}
      <div className="p-4 rounded-2xl bg-[#0B2240] text-white space-y-2">
        <p className="text-xs uppercase tracking-wider text-[#E2C27D] font-semibold flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Custom Idea?
        </p>
        <p className="text-xs text-white/85 leading-relaxed">
          Want to mix items into a bespoke hamper or order branded corporate kits?
        </p>
        <Link
          to="/custom-solutions"
          className="inline-block text-xs font-semibold text-[#E2C27D] underline underline-offset-2 pt-1"
        >
          Request Custom Solution →
        </Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Banner */}
      <div className="mb-8 pb-6 border-b border-[#0B2240]/10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
            PRESENTIQUE Catalog
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2240] mt-1">
            All Personalised Gifts &amp; Keepsakes
          </h1>
          <p className="text-sm text-[#57534E] mt-1">
            Showing {filtered.length} handcrafted {filtered.length === 1 ? 'gift' : 'gifts'} photographed in our studio.
          </p>
        </div>

        {/* Search + Sort Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center bg-white border border-[#0B2240]/15 rounded-xl px-3 py-2 flex-1 sm:w-56">
            <Search className="w-4 h-4 text-[#57534E] shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder="Filter by keyword..."
              className="bg-transparent border-none outline-none text-xs px-2 w-full"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#0B2240]/15 bg-white text-xs font-semibold text-[#0B2240]"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>

          <select
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            aria-label="Sort gifts"
            className="px-3.5 py-2 rounded-xl border border-[#0B2240]/15 bg-white text-xs font-semibold text-[#0B2240] outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 p-5 rounded-2xl bg-white border border-[#0B2240]/10 shadow-2xs">
            {FilterPanel}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="text-center py-16 px-6 rounded-3xl bg-white border border-[#0B2240]/10">
              <h2 className="font-display text-2xl font-bold text-[#0B2240]">
                No matching gifts found
              </h2>
              <p className="text-sm text-[#57534E] mt-1">
                Try clearing your filters or ask us to craft a custom gift tailored to your exact idea.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-5 py-2.5 rounded-full bg-[#0B2240] text-white text-xs font-semibold cursor-pointer"
                >
                  Clear All Filters
                </button>
                <Link
                  to="/custom-solutions"
                  className="px-5 py-2.5 rounded-full border border-[#5B1424] text-[#5B1424] text-xs font-semibold"
                >
                  Request Custom Solution
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0B2240]/50 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-[#FFFDF9] h-full p-5 overflow-y-auto z-10 shadow-2xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#F3ECE2]"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
};
