import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  PackageCheck,
  Palette,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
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
    caption: 'Heart LED lamp, ceramic photo mug, teak frame, wallet & diary in a ribboned keepsake box.',
    ctaText: 'Shop Signature Hamper',
    ctaLink: '/product/signature-personalized-gift-hamper',
  },
  {
    image: '/images/photo-cube.jpg',
    eyebrow: 'Warm Memory Keepsake',
    headline: 'Five Cherished Photos. One Radiant Glow.',
    caption: 'Optical acrylic LED cube resting on an engraved solid wood base.',
    ctaText: 'Personalize LED Cube',
    ctaLink: '/product/personalised-led-photo-cube',
  },
  {
    image: '/images/corporate-gifts.jpg',
    eyebrow: 'Corporate & Custom Solutions',
    headline: 'Executive Gifting Crafted With Your Identity',
    caption: 'Laser-engraved flasks, diaries, desk clocks & wireless powerbanks for teams & clients.',
    ctaText: 'Explore Corporate Suites',
    ctaLink: '/custom-solutions?type=corporate-branding',
  },
];

export const HomePage: React.FC = () => {
  const [heroIdx, setHeroIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<'all' | GiftCategory>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const currentSlide = HERO_SLIDES[heroIdx];

  return (
    <div>
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF6F0] via-[#FFFDF9] to-[#F3ECE2] border-b border-[#0B2240]/10">
        {/* Subtle decorative aura */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C99E48]/12 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#5B1424]/8 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B2240]/6 border border-[#C99E48]/45 text-xs font-semibold text-[#0B2240]">
              <Sparkles className="w-3.5 h-3.5 text-[#C99E48]" />
              <span>Handcrafted Personalization Studio • Delhi NCR</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#0B2240] leading-[1.08] tracking-tight">
              Gifts That Hold{' '}
              <span className="italic text-[#5B1424] font-semibold">Memories,</span>{' '}
              Not Just Things.
            </h1>

            <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-xl">
              From glowing LED photo keepsakes and engraved wooden frames to luxury ribboned hampers and branded corporate suites—every PRESENTIQUE piece is crafted around the person you love.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0B2240] text-white text-sm font-semibold hover:bg-[#15345C] shadow-md hover:shadow-lg transition-all"
              >
                Explore Curated Gifts
                <ArrowRight className="w-4 h-4 text-[#E2C27D]" />
              </Link>
              <Link
                to="/custom-solutions"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#5B1424]/30 bg-white text-[#5B1424] text-sm font-semibold hover:bg-[#5B1424] hover:text-white transition-all"
              >
                <Gift className="w-4 h-4" />
                Request Custom Solution
              </Link>
            </div>

            {/* Trust Strip */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[#0B2240]/10 max-w-lg">
              <div>
                <p className="font-display text-2xl font-bold text-[#0B2240]">4.9 ★</p>
                <p className="text-xs text-[#57534E]">Loved by gifters</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#0B2240]">24–48h</p>
                <p className="text-xs text-[#57534E]">Studio dispatch</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#0B2240]">1 to 5,000+</p>
                <p className="text-xs text-[#57534E]">Single &amp; bulk orders</p>
              </div>
            </div>
          </div>

          {/* Right Real-Photo Hero Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#C99E48]/40 bg-white shadow-2xl">
              <div className="aspect-[4/3] relative bg-[#F3ECE2]">
                <img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt={currentSlide.headline}
                  className="w-full h-full object-cover animate-fade-up"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/85 via-[#0B2240]/15 to-transparent" />

                {/* Slide Controls */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setHeroIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    className="w-9 h-9 rounded-full bg-white/90 text-[#0B2240] flex items-center justify-center hover:bg-white shadow-sm"
                    aria-label="Previous featured gift"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                    className="w-9 h-9 rounded-full bg-white/90 text-[#0B2240] flex items-center justify-center hover:bg-white shadow-sm"
                    aria-label="Next featured gift"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Overlay Caption */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                  <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#E2C27D] font-semibold mb-1">
                    {currentSlide.eyebrow}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                    {currentSlide.headline}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/85 mt-1.5 max-w-md">
                    {currentSlide.caption}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <Link
                      to={currentSlide.ctaLink}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C99E48] text-[#0B2240] text-xs font-bold hover:bg-[#E2C27D] transition-colors"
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
                          className={`h-2 rounded-full transition-all ${
                            i === heroIdx ? 'w-6 bg-[#E2C27D]' : 'w-2 bg-white/45'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY STRIP (REAL PHOTO THUMBNAILS) */}
      <section className="py-10 sm:py-12 border-b border-[#0B2240]/8 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
                Browse by Craft
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2240] mt-1">
                Every Keepsake, Thoughtfully Made
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs sm:text-sm font-semibold text-[#0B2240] hover:text-[#5B1424] inline-flex items-center gap-1 shrink-0"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex lg:grid lg:grid-cols-7 gap-3.5 overflow-x-auto no-scrollbar pb-2">
            {CATEGORY_ITEMS.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.id}`}
                className="group min-w-[138px] lg:min-w-0 rounded-2xl border border-[#0B2240]/10 bg-[#FAF6F0] p-2.5 hover:border-[#C99E48] hover:bg-white transition-all text-center shadow-2xs"
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F3ECE2] mb-2.5">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs font-bold text-[#0B2240] group-hover:text-[#5B1424]">
                  {cat.name}
                </p>
                <p className="text-[10px] text-[#57534E] mt-0.5 line-clamp-1">{cat.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CURATED PRODUCT SHOWCASE WITH INTERACTIVE CATEGORY FILTER TABS */}
      <section className="py-14 sm:py-16 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
                The PRESENTIQUE Collection
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2240] mt-1">
                Personalised Gifts Ready to Customize
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-[#0B2240] text-white'
                    : 'bg-white border border-[#0B2240]/15 text-[#0B2240] hover:border-[#C99E48]'
                }`}
              >
                All ({PRODUCTS.length})
              </button>
              {CATEGORY_ITEMS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#0B2240] text-white'
                      : 'bg-white border border-[#0B2240]/15 text-[#0B2240] hover:border-[#C99E48]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SHOP BY OCCASION & EMOTION */}
      <section className="py-14 sm:py-16 bg-[#FFFDF9] border-y border-[#0B2240]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="font-['Great_Vibes'] text-3xl text-[#5B1424]">Celebrate Every Bond</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2240] mt-1">
              Find the Right Gift by Occasion
            </h2>
            <p className="text-sm text-[#57534E] mt-2">
              Whether it is a quiet thank-you, an anniversary surprise, or welcoming 200 new teammates—start with the feeling you want to leave behind.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {OCCASION_CARDS.map((card) => (
              <Link
                key={card.occasion}
                to={`/shop?occasion=${encodeURIComponent(card.occasion)}`}
                className="group relative rounded-2xl overflow-hidden aspect-[16/10] border border-[#0B2240]/12 shadow-sm"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/90 via-[#0B2240]/30 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <h3 className="font-display text-2xl font-bold">{card.title}</h3>
                  <p className="text-xs text-white/85 mt-1">{card.subtitle}</p>
                  <span className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-[#E2C27D] group-hover:translate-x-1 transition-transform">
                    Explore Gifts <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW PRESENTIQUE CRAFTS YOUR GIFT (4-STEP STORY) */}
      <section className="py-14 sm:py-16 bg-[#0B2240] text-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#E2C27D] font-semibold">
                Our Gifting Craft
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
                How Every Memory Becomes a Keepsake
              </h2>
            </div>
            <p className="text-sm text-[#FAF6F0]/75 max-w-md">
              We never rush personalization. Each photograph is color-balanced and each box is ribbon-finished by hand in our Delhi studio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: '01',
                icon: Heart,
                title: 'Choose Your Keepsake',
                desc: 'Pick a curated hamper, glowing LED cube, photo frame, apparel, or everyday accessory.',
              },
              {
                step: '02',
                icon: Palette,
                title: 'Share Photos & Words',
                desc: 'Upload your favourite photograph, monogram initials, or company logo right on the product page.',
              },
              {
                step: '03',
                icon: PackageCheck,
                title: 'Hand-Finished Presentation',
                desc: 'Precision UV print or laser engraving packed inside luxury velvet/satin ribbon boxes.',
              },
              {
                step: '04',
                icon: Truck,
                title: 'Delivered Ready to Gift',
                desc: 'Dispatched within 24–48 hours with optional price-hidden gift slips anywhere in India.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white/5 border border-white/12 hover:border-[#C99E48]/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#C99E48]/20 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-[#E2C27D]" />
                  </div>
                  <span className="font-display text-2xl font-bold text-[#C99E48]/60">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-xs text-[#FAF6F0]/75 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BESPOKE & CORPORATE CUSTOM SOLUTIONS SPOTLIGHT */}
      <section className="py-14 sm:py-16 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#C99E48]/40 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5B1424]/10 text-[#5B1424] text-xs font-semibold w-fit">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Custom &amp; Corporate Gifting Studio</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2240] leading-tight">
                Need Something Tailored From Scratch?
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Planning a custom anniversary box with specific items, 250 wedding return favors, or logo-engraved employee onboarding suites? Tell us your occasion, budget per gift, and timeline—our Delhi gifting specialists will design a bespoke solution for you.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#0B2240]/8">
                  <p className="text-xs font-bold text-[#0B2240]">Zero Rigid MOQ</p>
                  <p className="text-[11px] text-[#57534E] mt-0.5">
                    1 bespoke hamper to 5,000+ corporate kits
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#0B2240]/8">
                  <p className="text-xs font-bold text-[#0B2240]">Free Design Mockup</p>
                  <p className="text-[11px] text-[#57534E] mt-0.5">
                    Logo &amp; engraving preview before production
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/custom-solutions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#5B1424] text-white text-sm font-semibold hover:bg-[#7A1E33] transition-colors shadow-sm"
                >
                  Open Custom Solutions Builder <ArrowRight className="w-4 h-4 text-[#E2C27D]" />
                </Link>
                <Link
                  to="/product/corporate-executive-gifting-suite"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#0B2240]/20 text-[#0B2240] text-sm font-semibold hover:bg-[#FAF6F0] transition-colors"
                >
                  View Corporate Suite
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[280px] bg-[#F3ECE2]">
              <img
                src="/images/corporate-gifts.jpg"
                alt="PRESENTIQUE Corporate and Custom Gifting Solutions"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. VERIFIED CUSTOMER STORIES */}
      <section className="py-14 sm:py-16 bg-[#FFFDF9] border-t border-[#0B2240]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
                Trusted Across India
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2240] mt-1">
                Stories Behind the Smiles
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF6F0] border border-[#C99E48]/40 text-xs font-semibold text-[#0B2240]">
              <Award className="w-4 h-4 text-[#C99E48]" />
              <span>4.9/5 Average Rating • 750+ Happy Deliveries</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_STORIES.map((story) => (
              <div
                key={story.name}
                className="p-6 rounded-2xl bg-[#FAF6F0] border border-[#0B2240]/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-6 h-6 text-[#C99E48]" />
                    <div className="flex items-center gap-0.5 text-[#C99E48]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#1C1917] leading-relaxed italic">
                    “{story.quote}”
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#0B2240]/10">
                  <p className="text-sm font-bold text-[#0B2240]">{story.name}</p>
                  <p className="text-xs text-[#57534E]">
                    {story.location} • {story.gift}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="py-14 sm:py-16 bg-[#FAF6F0] border-t border-[#0B2240]/8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#5B1424]">
              <ShieldCheck className="w-4 h-4" /> Gifting Questions Answered
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2240] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white border border-[#0B2240]/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#0B2240] cursor-pointer"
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
                    <div className="px-5 pb-4 text-sm text-[#57534E] leading-relaxed border-t border-[#0B2240]/6 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
