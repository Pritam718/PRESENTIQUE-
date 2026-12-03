import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { BUSINESS_INFO } from '../../data/content';
import type { CustomSolutionInquiry } from '../../types';

export const LeadCollectionSection: React.FC = () => {
  const { submitCustomInquiry, showToast } = useStore();

  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState('Anniversary / Birthday Surprise');
  const [budgetPerGift, setBudgetPerGift] = useState('₹1,000 – ₹2,500');
  const [quantityTier, setQuantityTier] = useState('1–5 Gifts');
  const [customNotes, setCustomNotes] = useState('');
  const [submitted, setSubmitted] = useState<CustomSolutionInquiry | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isCorp = occasion.toLowerCase().includes('corporate');
    const isWedding = occasion.toLowerCase().includes('wedding');
    const ticket = submitCustomInquiry({
      solutionType: isCorp
        ? 'corporate-branding'
        : isWedding
        ? 'wedding-events'
        : 'individual-hamper',
      occasion,
      quantityTier,
      budgetPerGift,
      selectedCategories: ['Curated Recommendation'],
      customNotes: customNotes.trim() || 'Requesting personalized gifting consultation.',
      contactName: contactName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: 'India',
      targetDate: '',
    });
    setSubmitted(ticket);
  };

  return (
    <section
      id="lead-collection"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#FFF8F4] to-[#F6EBE4] border-t border-[#2B1B17]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#2B1B17] text-[#FFF8F4] overflow-hidden shadow-2xl border border-[#D49B7E]/40 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Emotional & Studio Column */}
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-[#2B1B17] via-[#38211C] to-[#2B1B17] relative overflow-hidden">
            <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#D49B7E]/15 blur-3xl" />

            <div className="space-y-4 relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D49B7E]/20 border border-[#D49B7E]/40 text-[#F0CFC0] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> Personal Gifting Concierge
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Have a Special Gift Idea? Let Us Curate It For You.
              </h2>
              <p className="text-sm text-[#FFF8F4]/80 leading-relaxed">
                Share your occasion, budget, or bulk requirement right here. Our Delhi studio specialists will get back with curated real-product pairings, mockup previews, and best pricing.
              </p>

              <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[16/9] mt-2">
                <img
                  src="/images/keychains-box.jpg"
                  alt="PRESENTIQUE luxury presentation box"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/12 space-y-2 text-xs text-[#FFF8F4]/80 relative z-10">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#F0CFC0] shrink-0" />
                <span>Free digital engraving &amp; box mockup before printing</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F0CFC0] shrink-0" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F0CFC0] shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </p>
            </div>
          </div>

          {/* Right Lead Collection Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 bg-[#FFFCFA] text-[#2B1B17]">
            {submitted ? (
              <div className="h-full flex flex-col justify-center space-y-5 animate-fade-up py-6">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-700" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5B1424]">
                    Request Logged • {submitted.ticketId}
                  </span>
                  <h3 className="font-display text-3xl font-bold text-[#2B1B17] mt-1">
                    Thank You, {submitted.contactName}!
                  </h3>
                  <p className="text-sm text-[#6B534B] mt-2">
                    Your gifting inquiry for <strong>{submitted.occasion}</strong> ({submitted.quantityTier}) is saved. Send it directly to our email inbox or copy the summary below.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
                      `PRESENTIQUE Inquiry ${submitted.ticketId}`
                    )}&body=${encodeURIComponent(
                      `Name: ${submitted.contactName}\nPhone: ${submitted.phone}\nEmail: ${submitted.email}\nOccasion: ${submitted.occasion}\nQuantity: ${submitted.quantityTier}\nBudget: ${submitted.budgetPerGift}\nIdea: ${submitted.customNotes}`
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2B1B17] text-white text-xs font-semibold"
                  >
                    <Mail className="w-4 h-4 text-[#F0CFC0]" /> Email to {BUSINESS_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        `${submitted.ticketId} | ${submitted.contactName} (${submitted.phone}) | ${submitted.occasion} | ${submitted.customNotes}`
                      );
                      showToast('Lead inquiry details copied!');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#2B1B17]/20 text-xs font-semibold text-[#2B1B17] cursor-pointer"
                  >
                    <Copy className="w-4 h-4" /> Copy Summary
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="text-xs font-semibold text-[#5B1424] hover:underline px-2 cursor-pointer"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
                    Quick Callback &amp; Gift Consultation
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1B17] mt-1">
                    Tell Us Who You Are Gifting
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Priya Malhotra"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#2B1B17]/15 bg-white text-sm outline-none focus:border-[#2B1B17]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      minLength={10}
                      maxLength={16}
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#2B1B17]/15 bg-white text-sm outline-none focus:border-[#2B1B17]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#2B1B17]/15 bg-white text-sm outline-none focus:border-[#2B1B17]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                      Gifting Occasion
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 bg-white text-sm outline-none focus:border-[#2B1B17]"
                    >
                      <option>Anniversary / Birthday Surprise</option>
                      <option>Corporate / Team Branding</option>
                      <option>Wedding Invitations &amp; Return Gifts</option>
                      <option>Custom Hamper Request</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                      Quantity Needed
                    </label>
                    <select
                      value={quantityTier}
                      onChange={(e) => setQuantityTier(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 bg-white text-sm outline-none focus:border-[#2B1B17]"
                    >
                      <option>1–5 Gifts</option>
                      <option>10–50 Kits</option>
                      <option>50–250 Kits</option>
                      <option>250+ Bulk Order</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                      Budget Range
                    </label>
                    <select
                      value={budgetPerGift}
                      onChange={(e) => setBudgetPerGift(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 bg-white text-sm outline-none focus:border-[#2B1B17]"
                    >
                      <option>Under ₹500 / gift</option>
                      <option>₹500 – ₹1,000 / gift</option>
                      <option>₹1,000 – ₹2,500 / gift</option>
                      <option>₹2,500+ Luxury Tier</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                    What would you like to personalize?
                  </label>
                  <textarea
                    rows={3}
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="Share names, theme, delivery city, or items you want to combine..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#2B1B17]/15 bg-white text-sm outline-none focus:border-[#2B1B17]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#5B1424] text-white text-sm font-semibold hover:bg-[#7A1E33] shadow-lg cursor-pointer transition-all"
                >
                  <Send className="w-4 h-4 text-[#F0CFC0]" />
                  Get My Custom Gift Plan
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
