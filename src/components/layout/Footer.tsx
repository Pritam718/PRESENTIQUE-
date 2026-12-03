import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/content';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2B1B17] text-[#FFF8F4] pb-20 lg:pb-0 print:hidden">
      {/* Emotional & Service Promise Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/images/presentique-logo.jpg"
              alt="PRESENTIQUE"
              className="w-12 h-12 rounded-xl object-contain bg-white p-1"
            />
            <div>
              <p className="font-display text-2xl font-bold tracking-wide text-white">
                PRESENTIQUE™
              </p>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#F0CFC0]">
                {BUSINESS_INFO.tagline}
              </p>
            </div>
          </div>
          <p className="font-['Dancing_Script'] text-2xl text-[#F0CFC0] mb-3">
            {BUSINESS_INFO.motto}
          </p>
          <p className="text-xs text-[#FFF8F4]/75 leading-relaxed">
            Personalised keepsakes, glowing LED memories, custom prints, and executive hampers designed to make every celebration unforgettable.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-white mb-4">Curated Shop</h4>
          <ul className="space-y-2.5 text-sm text-[#FFF8F4]/80">
            <li>
              <Link to="/shop" className="hover:text-[#F0CFC0] transition-colors">
                All Personalized Gifts
              </Link>
            </li>
            <li>
              <Link to="/shop?category=signature-hampers" className="hover:text-[#F0CFC0] transition-colors">
                Signature Gift Hampers
              </Link>
            </li>
            <li>
              <Link to="/shop?category=led-photo-gifts" className="hover:text-[#F0CFC0] transition-colors">
                LED Photo Cubes
              </Link>
            </li>
            <li>
              <Link to="/shop?category=photo-frames" className="hover:text-[#F0CFC0] transition-colors">
                Personalised Photo Frames
              </Link>
            </li>
            <li>
              <Link to="/shop?category=corporate-gifts" className="hover:text-[#F0CFC0] transition-colors">
                Corporate Gifting Suites
              </Link>
            </li>
            <li>
              <Link to="/collections" className="hover:text-[#F0CFC0] transition-colors">
                Gift Collections
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-white mb-4">
            Custom &amp; Care
          </h4>
          <ul className="space-y-2.5 text-sm text-[#FFF8F4]/80">
            <li>
              <Link to="/custom-solutions" className="hover:text-[#F0CFC0] transition-colors font-medium text-[#F0CFC0]">
                Request Custom Solution
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#F0CFC0] transition-colors">
                Our Story &amp; Studio
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#F0CFC0] transition-colors">
                Contact &amp; Bulk Inquiries
              </Link>
            </li>
            <li>
              <Link to="/shipping-returns" className="hover:text-[#F0CFC0] transition-colors">
                Shipping &amp; Returns
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-[#F0CFC0] transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-[#F0CFC0] transition-colors">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-white mb-4">Visit &amp; Reach Us</h4>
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

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#FFF8F4]/65">
          <p>© {new Date().getFullYear()} PRESENTIQUE™. All rights reserved.</p>
          <p>Handcrafted personalization studio in Mahavir Enclave, Delhi 110045</p>
        </div>
      </div>
    </footer>
  );
};
