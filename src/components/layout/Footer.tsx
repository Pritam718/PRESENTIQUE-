import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/content';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2B1B17] text-[#FFF8F4] pb-24 lg:pb-0 print:hidden">
      {/* Emotional & Service Promise Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#D49B7E]/15 border border-[#D49B7E]/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-[#F0CFC0]" />
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-white">Crafted to Emotion</h4>
              <p className="text-xs text-[#FFF8F4]/75 leading-relaxed mt-0.5">
                Every photo, engraving &amp; ribbon box is quality-checked by our Delhi studio before dispatch.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#D49B7E]/15 border border-[#D49B7E]/30 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-[#F0CFC0]" />
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-white">Pan-India Delivery</h4>
              <p className="text-xs text-[#FFF8F4]/75 leading-relaxed mt-0.5">
                1–2 days across Delhi NCR &amp; 3–5 days across India with protective gift-safe packaging.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#D49B7E]/15 border border-[#D49B7E]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#F0CFC0]" />
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-white">Bespoke &amp; Bulk Ready</h4>
              <p className="text-xs text-[#FFF8F4]/75 leading-relaxed mt-0.5">
                Single surprise gifts or 500+ logo-branded corporate suites tailored to your budget.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        <div>
          <Link
            to="/"
            className="inline-block rounded-2xl bg-white p-2.5 border border-[#D49B7E]/45 shadow-md hover:shadow-lg transition-shadow mb-4"
            aria-label="PRESENTIQUE Home"
          >
            <img
              src="/images/presentique-logo.jpg"
              alt="PRESENTIQUE — Gifts, Prints & More | Present More Happiness"
              className="h-24 w-auto object-contain"
            />
          </Link>
          <p className="text-xs text-[#FFF8F4]/75 leading-relaxed max-w-xs">
            Personalised keepsakes, glowing LED memories, custom prints, and executive hampers designed to make every celebration unforgettable.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-3.5 h-px bg-[#D49B7E]" aria-hidden="true" />
            Curated Shop
          </h4>
          <ul className="space-y-2.5 text-sm text-[#FFF8F4]/80">
            <li>
              <Link to="/shop" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                All Personalized Gifts
              </Link>
            </li>
            <li>
              <Link to="/shop?category=signature-hampers" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                Signature Gift Hampers
              </Link>
            </li>
            <li>
              <Link to="/shop?category=led-photo-gifts" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                LED Photo Cubes
              </Link>
            </li>
            <li>
              <Link to="/shop?category=photo-frames" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                Personalised Photo Frames
              </Link>
            </li>
            <li>
              <Link to="/shop?category=corporate-gifts" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                Corporate Gifting Suites
              </Link>
            </li>
            <li>
              <Link to="/collections" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                Gift Collections
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-3.5 h-px bg-[#D49B7E]" aria-hidden="true" />
            Custom &amp; Care
          </h4>
          <ul className="space-y-2.5 text-sm text-[#FFF8F4]/80">
            <li>
              <Link to="/custom-solutions" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all font-medium text-[#F0CFC0]">
                Request Custom Solution
              </Link>
            </li>
            <li>
              <Link to="/about" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                Our Story &amp; Studio
              </Link>
            </li>
            <li>
              <Link to="/contact" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                Contact &amp; Bulk Inquiries
              </Link>
            </li>
            <li>
              <Link to="/shipping-returns" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                Shipping &amp; Returns
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="inline-block hover:text-[#F0CFC0] hover:translate-x-0.5 transition-all">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-3.5 h-px bg-[#D49B7E]" aria-hidden="true" />
            Visit &amp; Reach Us
          </h4>
          <div className="space-y-3 text-sm text-[#FFF8F4]/80">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F0CFC0] mt-0.5 shrink-0" />
              <span>{BUSINESS_INFO.address}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#F0CFC0] mt-0.5 shrink-0" />
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="hover:text-[#F0CFC0] transition-colors break-all"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>
            <p className="text-xs text-[#FFF8F4]/60 pt-1">{BUSINESS_INFO.hours}</p>

            <div className="pt-3">
              <p className="text-[11px] uppercase tracking-wider text-[#FFF8F4]/60 mb-2">
                Accepted Checkout Modes
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['UPI', 'Visa', 'Mastercard', 'RuPay', 'NetBanking', 'COD'].map((m) => (
                  <span
                    key={m}
                    className="px-2 py-0.5 rounded border border-white/15 bg-white/5 text-[11px] font-medium text-[#FFF8F4]/90"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Logo Mark */}
      <div className="border-t border-white/10 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FFF8F4]/70 pr-16 sm:pr-44">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/presentique-logo.jpg"
              alt="PRESENTIQUE"
              className="w-8 h-8 rounded-lg object-contain bg-white p-0.5 border border-[#D49B7E]/40 shrink-0"
            />
            <p>© {new Date().getFullYear()} PRESENTIQUE™. All rights reserved.</p>
          </div>
          <p>Handcrafted personalization studio in Mahavir Enclave, Delhi 110045</p>
        </div>
      </div>
    </footer>
  );
};
