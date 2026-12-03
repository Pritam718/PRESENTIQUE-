import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  Gift,
  Heart,
  PackageCheck,
  Palette,
  Quote,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { LeadCollectionSection } from '../components/home/LeadCollectionSection';
import { ProductCard } from '../components/shop/ProductCard';
import {
  CATEGORY_ITEMS,
  CUSTOMER_STORIES,
  HOME_FAQS,
  OCCASION_CARDS,
} from '../data/content';
import { PRODUCTS } from '../data/products';
import type { GiftCategory } from '../types';

const HERO_SLIDES = [
  {
    image: '/images/signature-hamper.jpg',
    eyebrow: 'Signature Collection',
    headline: 'Heirloom Gift Hampers That Speak From the Heart',
    caption:
      'Heart LED lamp, ceramic photo mug, teak frame, wallet & diary in a ribboned keepsake box.',
    ctaText: 'Personalize Hamper',
    ctaLink: '/shop/signature-personalized-gift-hamper',
  },
  {
    image: '/images/photo-cube.jpg',
    eyebrow: 'Warm Memory Keepsake',
    headline: 'Five Cherished Photos. One Radiant Glow.',
    caption: 'Optical acrylic LED cube resting on an engraved solid wood base.',
    ctaText: 'Customize LED Cube',
    ctaLink: '/shop/personalised-led-photo-cube',
  },
  {
    image: '/images/photo-frames.jpg',
    eyebrow: 'Artisan Photo Frames',
    headline: 'Turn Favourite Moments Into Timeless Decor',
    caption: 'Engraved bamboo, pressed floral white & illuminated heart acrylic frames.',
    ctaText: 'Explore Photo Frames',
    ctaLink: '/shop/personalised-photo-frames-collection',
  },
  {
    image: '/images/corporate-gifts.jpg',
    eyebrow: 'Corporate & Custom Solutions',
    headline: 'Executive Gifting Crafted With Your Identity',
    caption:
      'Laser-engraved flasks, diaries, desk clocks & wireless powerbanks for teams & clients.',
    ctaText: 'Explore Corporate Suites',
    ctaLink: '/shop/corporate-executive-gifting-suite',
  },
  {
    image: '/images/keychains-box.jpg',
    eyebrow: 'Velvet Boxed Tokens',
    headline: 'Small Keepsakes Carried Every Single Day',
    caption: 'Engraved metal, beechwood & floral gold-flake resin alphabet keychains.',
    ctaText: 'Shop Keychain Box',
    ctaLink: '/shop/luxury-personalised-keychains-box',
  },
];

const MARQUEE_ITEMS = [
  ...PRODUCTS,
  ...PRODUCTS,
];

export const HomePage: React.FC = () => {
  const [heroIdx, setHeroIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | GiftCategory>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Automatic Hero Carousel every 3.5 seconds
  useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const currentSlide = HERO_SLIDES[heroIdx];

  return (
    <div>
      {/* 1. DRAMATIC EDITORIAL HERO SECTION WITH AUTOMATIC CAROUSEL */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2B1B17] via-[#421A22] to-[#5B1424] text-[#FFF8F4] border-b border-[#D49B7E]/40">
        {/* Ambient Glowing Radial Accents */}
        <div className="pointer-events-none absolute -top-28 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#D49B7E]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 w-96 h-96 rounded-full bg-[#7A1E33]/35 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          {/* Left Narrative */}
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-xs border border-[#D49B7E]/50 text-xs font-semibold text-[#F0CFC0]">
              <Sparkles className="w-3.5 h-3.5 text-[#F0CFC0]" />
              <span>PRESENTIQUE™ Studio • Handcrafted in Delhi NCR</span>
            </div>

            <div className="space-y-2">
              <p className="font-['Dancing_Script'] text-3xl sm:text-4xl text-[#F0CFC0]">
                Present More Happiness
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-bold text-white leading-[1.06] tracking-tight">
                Gifts That Hold{' '}
                <span className="italic text-[#F0CFC0] font-semibold underline decoration-[#D49B7E]/70 decoration-2 underline-offset-8">
                  Memories,
                </span>{' '}
                Not Just Things.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#FFF8F4]/80 leading-relaxed max-w-xl">
              From glowing LED photo cubes and engraved wooden frames to luxury ribboned hampers and branded corporate suites—crafted around the people you cherish.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-gold-shimmer text-[#2B1B17] text-sm font-bold shadow-[0_10px_30px_rgba(201,158,72,0.35)] hover:scale-[1.02] transition-transform"
              >
                Explore All Gifts
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/custom-solutions"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F0CFC0]/50 bg-white/10 backdrop-blur-xs text-white text-sm font-semibold hover:bg-white hover:text-[#2B1B17] transition-all"
              >
                <Gift className="w-4 h-4 text-[#F0CFC0]" />
                Request Custom Solution
              </Link>
            </div>

            {/* Trust Strip */}
            <div className="pt-5 grid grid-cols-3 gap-3 sm:gap-4 border-t border-white/15 max-w-lg">
              <div>
                <p className="font-display text-xl sm:text-3xl font-bold text-[#F0CFC0] whitespace-nowrap">4.9 ★</p>
                <p className="text-[11px] sm:text-xs text-[#FFF8F4]/75">Loved across India</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-3xl font-bold text-white whitespace-nowrap">24–48h</p>
                <p className="text-[11px] sm:text-xs text-[#FFF8F4]/75">Studio dispatch</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-3xl font-bold text-white whitespace-nowrap">1–5,000+</p>
                <p className="text-[11px] sm:text-xs text-[#FFF8F4]/75">Single &amp; bulk kits</p>
              </div>
            </div>
          </div>

          {/* Right Automatic Real-Photo Hero Showcase */}
          <div
            className="lg:col-span-6 relative"
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
          >
            {/* Floating Decorative Chip */}
            <div className="hidden sm:flex absolute -top-4 -left-4 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#FFFCFA] text-[#2B1B17] shadow-xl border border-[#D49B7E]/60 animate-float-slow">
              <div className="w-7 h-7 rounded-full bg-[#5B1424] text-[#F0CFC0] flex items-center justify-center">
                <Heart className="w-3.5 h-3.5 fill-current" />
              </div>
              <div className="text-[11px] leading-tight">
                <p className="font-bold">100% Real Photos</p>
                <p className="text-[#6B534B]">Studio-crafted in Delhi</p>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden border-2 border-[#D49B7E]/65 bg-[#2B1B17] shadow-[0_25px_70px_rgba(0,0,0,0.45)]">
              <div className="aspect-[4/3] relative bg-[#442A24] overflow-hidden">
                <img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt={currentSlide.headline}
                  className="w-full h-full object-cover animate-ken-burns"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/95 via-[#2B1B17]/25 to-transparent" />

                {/* Slide Controls */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setHeroIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    className="w-9 h-9 rounded-full bg-white/95 text-[#2B1B17] flex items-center justify-center hover:bg-[#F0CFC0] shadow-md cursor-pointer transition-colors"
                    aria-label="Previous featured gift"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                    className="w-9 h-9 rounded-full bg-white/95 text-[#2B1B17] flex items-center justify-center hover:bg-[#F0CFC0] shadow-md cursor-pointer transition-colors"
                    aria-label="Next featured gift"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Overlay Caption */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 text-white">
                  <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#F0CFC0] font-semibold mb-1">
                    {currentSlide.eyebrow}
                  </span>
                  <h2
                    key={currentSlide.headline}
                    className="font-display text-2xl sm:text-3xl font-bold leading-tight animate-fade-up"
                  >
                    {currentSlide.headline}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/85 mt-1.5 max-w-md">
                    {currentSlide.caption}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <Link
                      to={currentSlide.ctaLink}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D49B7E] text-[#2B1B17] text-xs font-bold hover:bg-[#F0CFC0] transition-colors shadow-sm"
                    >
                      {currentSlide.ctaText} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <div className="flex items-center gap-1.5">
                      {HERO_SLIDES.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setHeroIdx(i)}
                          aria-label={`Go to slide ${i + 1}`}
                          className={`relative h-2 rounded-full overflow-hidden transition-all cursor-pointer ${
                            i === heroIdx ? 'w-8 bg-white/30' : 'w-2 bg-white/45'
                          }`}
                        >
                          {i === heroIdx && !carouselPaused && (
                            <span
                              key={`prog-${heroIdx}`}
                              className="absolute inset-y-0 left-0 bg-[#F0CFC0] animate-progress-35"
                            />
                          )}
                          {i === heroIdx && carouselPaused && (
                            <span className="absolute inset-0 bg-[#F0CFC0]" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AUTOMATIC CONTINUOUS REAL-PHOTO STUDIO REEL */}
      <section className="py-5 bg-[#F6EBE4] border-b border-[#D49B7E]/30 overflow-hidden">
        <div className="animate-marquee gap-4 items-center">
          {MARQUEE_ITEMS.map((item, idx) => (
            <Link
              key={`${item.id}-${idx}`}
              to={`/shop/${item.slug}`}
              className="group flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-white/90 border border-[#2B1B17]/10 hover:border-[#D49B7E] shadow-2xs shrink-0 transition-all"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform"
              />
              <div className="pr-2">
                <p className="text-[10px] uppercase tracking-wider font-semibold text-[#5B1424]">
                  {item.categoryLabel}
                </p>
                <p className="text-xs font-bold text-[#2B1B17] whitespace-nowrap">
                  {item.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. TRENDING PRODUCTS SECTION (RIGHT AFTER HERO) */}
      <section className="py-14 sm:py-16 bg-[#FFFCFA] border-b border-[#2B1B17]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424] flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#D49B7E]" /> Most Gifted This Week
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1B17] mt-1">
                  Trending Personalised Gifts
                </h2>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                    activeCategory === 'all'
                      ? 'bg-[#2B1B17] text-white shadow-xs'
                      : 'bg-[#FFF8F4] border border-[#2B1B17]/15 text-[#2B1B17] hover:border-[#D49B7E]'
                  }`}
                >
                  All Trending ({PRODUCTS.length})
                </button>
                {CATEGORY_ITEMS.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                      activeCategory === cat.id
                        ? 'bg-[#2B1B17] text-white shadow-xs'
                        : 'bg-[#FFF8F4] border border-[#2B1B17]/15 text-[#2B1B17] hover:border-[#D49B7E]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, i) => (
              <ScrollReveal key={product.id} delayMs={i * 60}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#2B1B17]/25 bg-[#FFF8F4] text-[#2B1B17] text-sm font-semibold hover:bg-[#2B1B17] hover:text-white transition-all shadow-2xs"
            >
              Browse Full Catalog &amp; Filters <ArrowRight className="w-4 h-4 text-[#D49B7E]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. CATEGORY SECTION (BY CRAFT + BY OCCASION) */}
      <section className="py-14 sm:py-16 bg-[#FFF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <ScrollReveal>
            <div>
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
                    Shop by Category
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1B17] mt-1">
                    Every Keepsake, Thoughtfully Made
                  </h2>
                </div>
                <Link
                  to="/collections"
                  className="text-xs sm:text-sm font-semibold text-[#2B1B17] hover:text-[#5B1424] inline-flex items-center gap-1 shrink-0"
                >
                  All Collections <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="flex lg:grid lg:grid-cols-7 gap-3.5 overflow-x-auto no-scrollbar pb-2">
                {CATEGORY_ITEMS.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${cat.id}`}
                    className="group min-w-[144px] lg:min-w-0 rounded-2xl border border-[#2B1B17]/10 bg-white p-2.5 hover:border-[#D49B7E] hover:-translate-y-1.5 hover:shadow-xl transition-all text-center shadow-2xs"
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F6EBE4] mb-2.5">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-xs font-bold text-[#2B1B17] group-hover:text-[#5B1424]">
                      {cat.name}
                    </p>
                    <p className="text-[10px] text-[#6B534B] mt-0.5 line-clamp-1">{cat.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div>
              <div className="text-center max-w-2xl mx-auto mb-8">
                <p className="font-['Dancing_Script'] text-3xl text-[#5B1424]">Celebrate Every Bond</p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1B17] mt-1">
                  Find the Right Gift by Occasion
                </h3>
                <p className="text-sm text-[#6B534B] mt-2">
                  Whether it is a quiet thank-you, an anniversary surprise, or welcoming 200 teammates—start with the feeling you want to leave behind.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {OCCASION_CARDS.map((card) => (
                  <Link
                    key={card.occasion}
                    to={`/shop?occasion=${encodeURIComponent(card.occasion)}`}
                    className="group relative rounded-2xl overflow-hidden aspect-[16/10] border border-[#2B1B17]/12 shadow-sm hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/90 via-[#2B1B17]/30 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                      <h4 className="font-display text-2xl font-bold">{card.title}</h4>
                      <p className="text-xs text-white/85 mt-1">{card.subtitle}</p>
                      <span className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-[#F0CFC0] group-hover:translate-x-1.5 transition-transform">
                        Explore Gifts <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. CUSTOM SOLUTIONS SECTION + CRAFT STORY */}
      <section className="py-14 sm:py-16 bg-[#FFFCFA] border-t border-[#2B1B17]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <ScrollReveal>
            <div className="rounded-3xl bg-white border border-[#D49B7E]/50 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#5B1424]/10 text-[#5B1424] text-xs font-semibold w-fit">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Bespoke &amp; Corporate Custom Solutions</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1B17] leading-tight">
                  Need Something Tailored From Scratch?
                </h2>
                <p className="text-sm sm:text-base text-[#6B534B] leading-relaxed">
                  Planning a custom anniversary box with handpicked keepsakes, 250 wedding return favors, or logo-engraved employee onboarding suites? Build your custom request or talk to our Delhi studio directly.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-[#FFF8F4] border border-[#2B1B17]/8">
                    <p className="text-xs font-bold text-[#2B1B17]">Zero Rigid MOQ</p>
                    <p className="text-[11px] text-[#6B534B] mt-0.5">
                      1 bespoke hamper to 5,000+ corporate kits
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FFF8F4] border border-[#2B1B17]/8">
                    <p className="text-xs font-bold text-[#2B1B17]">Free Design Mockup</p>
                    <p className="text-[11px] text-[#6B534B] mt-0.5">
                      Logo &amp; engraving preview before production
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/custom-solutions"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#5B1424] text-white text-sm font-semibold hover:bg-[#7A1E33] transition-colors shadow-sm"
                  >
                    Open Custom Solutions Builder <ArrowRight className="w-4 h-4 text-[#F0CFC0]" />
                  </Link>
                  <Link
                    to="/shop/corporate-executive-gifting-suite"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#2B1B17]/20 text-[#2B1B17] text-sm font-semibold hover:bg-[#FFF8F4] transition-colors"
                  >
                    View Corporate Suite
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[280px] bg-[#F6EBE4] overflow-hidden">
                <img
                  src="/images/corporate-gifts.jpg"
                  alt="PRESENTIQUE Corporate and Custom Gifting Solutions"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* 4-Step Gifting Craft Strip */}
          <ScrollReveal>
            <div className="rounded-3xl bg-[#2B1B17] text-[#FFF8F4] p-7 sm:p-10 shadow-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#F0CFC0] font-semibold">
                    Our Gifting Craft
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                    How Every Memory Becomes a Keepsake
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#FFF8F4]/75 max-w-md">
                  Each photograph is color-balanced and each box is satin-finished by hand in our Delhi studio.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    step: '01',
                    icon: Heart,
                    title: 'Choose Your Keepsake',
                    desc: 'Pick a curated hamper, LED cube, photo frame, apparel, or daily token.',
                  },
                  {
                    step: '02',
                    icon: Palette,
                    title: 'Share Photos & Words',
                    desc: 'Attach photos, names, or company logos directly on the gift page.',
                  },
                  {
                    step: '03',
                    icon: PackageCheck,
                    title: 'Hand-Finished Box',
                    desc: 'UV print or laser engraving packed in velvet & satin ribbon boxes.',
                  },
                  {
                    step: '04',
                    icon: Truck,
                    title: 'Pan-India Dispatch',
                    desc: 'Shipped in 24–48h with optional price-hidden gift slips.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="p-5 rounded-2xl bg-white/5 border border-white/12 hover:border-[#D49B7E]/60 hover:-translate-y-1 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl bg-[#D49B7E]/20 flex items-center justify-center">
                        <item.icon className="w-4 h-4 text-[#F0CFC0]" />
                      </div>
                      <span className="font-display text-xl font-bold text-[#D49B7E]/70">
                        {item.step}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-semibold text-white">{item.title}</h4>
                    <p className="text-xs text-[#FFF8F4]/75 mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Verified Stories + Quick FAQ */}
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
                      Trusted Across India
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1B17] mt-1">
                      Stories Behind the Smiles
                    </h3>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF8F4] border border-[#D49B7E]/40 text-xs font-semibold text-[#2B1B17]">
                    <Award className="w-3.5 h-3.5 text-[#D49B7E]" /> 4.9/5 Rating
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                  {CUSTOMER_STORIES.map((story) => (
                    <div
                      key={story.name}
                      className="p-5 rounded-2xl bg-[#FFF8F4] border border-[#2B1B17]/10 space-y-2.5 hover:border-[#D49B7E]/60 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <Quote className="w-5 h-5 text-[#D49B7E]" />
                        <div className="flex items-center gap-0.5 text-[#D49B7E]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-[#2B1B17] leading-relaxed italic">
                        “{story.quote}”
                      </p>
                      <p className="text-xs font-bold text-[#2B1B17]">
                        {story.name}{' '}
                        <span className="font-normal text-[#6B534B]">
                          • {story.location} ({story.gift})
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
                    Gifting Help
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1B17] mt-1">
                    Quick Questions
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {HOME_FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.q}
                        className="rounded-2xl bg-[#FFF8F4] border border-[#2B1B17]/10 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 font-semibold text-xs sm:text-sm text-[#2B1B17] cursor-pointer"
                          aria-expanded={isOpen}
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 text-[#5B1424] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-3.5 text-xs text-[#6B534B] leading-relaxed border-t border-[#2B1B17]/6 pt-2.5">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. LEAD COLLECTION FORM (DIRECTLY BEFORE FOOTER) */}
      <ScrollReveal>
        <LeadCollectionSection />
      </ScrollReveal>
    </div>
  );
};
