import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { CATEGORY_ITEMS, OCCASION_CARDS } from '../data/content';

export const CollectionsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 space-y-10 sm:space-y-12">
      <SectionHeading
        eyebrow="Curated Stories"
        title="Gift Collections"
        accentWord="Collections"
        subtitle="Explore our studio photography by gift category or the milestone you are celebrating."
        as="h1"
        icon={<Sparkles className="w-3.5 h-3.5 text-[#D49B7E]" />}
      />

      {/* Category Collections */}
      <section className="space-y-5">
        <SectionHeading
          eyebrow="Craftsmanship"
          title="By Signature Craft"
          accentWord="Signature Craft"
          as="h2"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORY_ITEMS.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="group rounded-3xl overflow-hidden bg-white border border-[#2B1B17]/10 shadow-xs hover:shadow-xl transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F6EBE4]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#2B1B17] group-hover:text-[#5B1424]">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#6B534B] mt-0.5">{cat.tagline}</p>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#FFF8F4] border border-[#2B1B17]/15 flex items-center justify-center shrink-0 group-hover:bg-[#2B1B17] group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Occasion Collections */}
      <section className="space-y-5">
        <SectionHeading
          eyebrow="Milestones"
          title="By Occasion & Sentiment"
          accentWord="Sentiment"
          as="h2"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {OCCASION_CARDS.map((card) => (
            <Link
              key={card.occasion}
              to={`/shop?occasion=${encodeURIComponent(card.occasion)}`}
              className="group relative rounded-3xl overflow-hidden aspect-[16/10] border border-[#2B1B17]/10"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/90 via-[#2B1B17]/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                <h3 className="font-display text-2xl font-bold">{card.title}</h3>
                <p className="text-xs text-white/80 mt-0.5">{card.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
