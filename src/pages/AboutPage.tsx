import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
            Our Story &amp; Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#2B1B17] leading-tight">
            Present More Happiness, One Memory at a Time.
          </h1>
          <p className="text-sm sm:text-base text-[#6B534B] leading-relaxed">
            Born in Delhi, <strong>PRESENTIQUE™ (Gifts • Prints • More)</strong> started with a simple belief: a gift should never feel mass-produced or forgettable. Whether it is a glowing acrylic photo cube on a bedside table, a pressed floral frame on a living room shelf, or an engraved corporate kit welcoming a new teammate, we craft keepsakes meant to stay.
          </p>
          <div className="p-4 rounded-2xl bg-white border border-[#D49B7E]/40 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#5B1424] shrink-0 mt-0.5" />
            <div className="text-xs space-y-0.5">
              <p className="font-bold text-[#2B1B17]">Studio Address</p>
              <p className="text-[#6B534B]">{BUSINESS_INFO.address}</p>
              <p className="text-[#5B1424] font-medium">{BUSINESS_INFO.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B1B17] text-white text-sm font-semibold"
            >
              Explore Our Gifts <ArrowRight className="w-4 h-4 text-[#F0CFC0]" />
            </Link>
            <Link
              to="/custom-solutions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#5B1424]/30 text-[#5B1424] text-sm font-semibold"
            >
              Request Custom Order
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <img
            src="/images/signature-hamper.jpg"
            alt="PRESENTIQUE Signature Gift Hamper"
            className="rounded-3xl aspect-[4/3] object-cover border border-[#2B1B17]/10 shadow-md col-span-2"
          />
          <img
            src="/images/photo-frames.jpg"
            alt="PRESENTIQUE Photo Frames"
            className="rounded-2xl aspect-[4/3] object-cover border border-[#2B1B17]/10"
          />
          <img
            src="/images/keychains-box.jpg"
            alt="PRESENTIQUE Keychains Box"
            className="rounded-2xl aspect-[4/3] object-cover border border-[#2B1B17]/10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Heart,
            title: 'Emotional Storytelling',
            desc: 'Every product is curated around milestones—anniversaries, birthdays, family memories, and workplace pride.',
          },
          {
            icon: Sparkles,
            title: 'Studio-Grade Prints & Engraving',
            desc: 'From 300 DPI archival photo prints to precision laser etching on wood and metal, we check every detail by hand.',
          },
          {
            icon: ShieldCheck,
            title: 'Gift-Ready Presentation',
            desc: 'Rigid satin-ribbon boxes, foam-fitted keepsake cases, and price-hidden gift slips ensure unforgettable unboxing.',
          },
        ].map((item) => (
          <div
            key={item.title}
            className="p-6 rounded-2xl bg-white border border-[#2B1B17]/10 space-y-2.5"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FFF8F4] border border-[#D49B7E]/40 flex items-center justify-center">
              <item.icon className="w-5 h-5 text-[#5B1424]" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#2B1B17]">{item.title}</h2>
            <p className="text-sm text-[#6B534B] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
