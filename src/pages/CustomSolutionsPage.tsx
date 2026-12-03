import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Briefcase,
  CheckCircle2,
  Copy,
  Gift,
  Heart,
  Mail,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO, CATEGORY_ITEMS } from '../data/content';
import type { CustomSolutionInquiry } from '../types';

export const CustomSolutionsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialType =
    (searchParams.get('type') as CustomSolutionInquiry['solutionType']) || 'individual-hamper';

  const { submitCustomInquiry, showToast } = useStore();

  const [solutionType, setSolutionType] =
    useState<CustomSolutionInquiry['solutionType']>(initialType);
  const [occasion, setOccasion] = useState('Anniversary / Personal Milestone');
  const [quantityTier, setQuantityTier] = useState('1–5 Bespoke Boxes');
  const [budgetPerGift, setBudgetPerGift] = useState('₹1,500 – ₹2,500 per gift');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'Signature Hampers',
    'LED Photo Cubes',
  ]);
  const [customNotes, setCustomNotes] = useState('');
  const [referenceFileName, setReferenceFileName] = useState('');
  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<CustomSolutionInquiry | null>(null);

  const toggleCategory = (name: string) => {
    setSelectedCategories((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = submitCustomInquiry({
      solutionType,
      occasion,
      quantityTier,
      budgetPerGift,
      selectedCategories,
      customNotes,
      referenceFileName: referenceFileName || undefined,
      contactName,
      companyName: companyName || undefined,
      email,
      phone,
      city,
      targetDate,
    });
    setSubmittedRecord(record);
  };

  const buildBriefText = (rec: CustomSolutionInquiry) =>
    `PRESENTIQUE Custom Solution Request (${rec.ticketId})\nType: ${rec.solutionType}\nOccasion: ${rec.occasion}\nQuantity: ${rec.quantityTier}\nBudget: ${rec.budgetPerGift}\nItems: ${rec.selectedCategories.join(', ')}\nNotes: ${rec.customNotes}\nContact: ${rec.contactName} (${rec.phone}, ${rec.email}) | City: ${rec.city} | Target Date: ${rec.targetDate}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#5B1424]/10 text-[#5B1424] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> Bespoke &amp; Bulk Customization Studio
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#2B1B17] mt-3 leading-tight">
          Tell Us What You Imagine — We Will Craft It.
        </h1>
        <p className="text-sm sm:text-base text-[#6B534B] mt-3 leading-relaxed">
          From one-of-a-kind anniversary hampers with handpicked keepsakes to 500+ logo-engraved corporate welcome kits, configure your requirements below and our Delhi studio team will share a custom mockup &amp; quote.
        </p>
      </div>

      {submittedRecord ? (
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-white border border-[#D49B7E] shadow-xl space-y-5 animate-fade-up">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-700" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#5B1424]">
              Ticket {submittedRecord.ticketId} Created
            </span>
            <h2 className="font-display text-3xl font-bold text-[#2B1B17] mt-1">
              We Received Your Custom Gift Brief!
            </h2>
            <p className="text-sm text-[#6B534B] mt-2">
              Thank you, <strong>{submittedRecord.contactName}</strong>. A confirmation brief has been saved locally for testing, and you can email it directly to{' '}
              <span className="font-semibold text-[#2B1B17]">{BUSINESS_INFO.email}</span> in one click.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF8F4] border border-[#2B1B17]/10 text-xs space-y-1.5 text-[#2B1B17]">
            <p>
              <strong>Solution Type:</strong> {submittedRecord.solutionType}
            </p>
            <p>
              <strong>Occasion:</strong> {submittedRecord.occasion}
            </p>
            <p>
              <strong>Quantity &amp; Budget:</strong> {submittedRecord.quantityTier} •{' '}
              {submittedRecord.budgetPerGift}
            </p>
            <p>
              <strong>Selected Categories:</strong>{' '}
              {submittedRecord.selectedCategories.join(', ') || 'Open to recommendations'}
            </p>
            {submittedRecord.customNotes && (
              <p>
                <strong>Notes:</strong> {submittedRecord.customNotes}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
                `Custom Gift Inquiry ${submittedRecord.ticketId}`
              )}&body=${encodeURIComponent(buildBriefText(submittedRecord))}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2B1B17] text-white text-xs font-semibold"
            >
              <Mail className="w-4 h-4 text-[#F0CFC0]" /> Send Brief via Email
            </a>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(buildBriefText(submittedRecord));
                showToast('Inquiry summary copied to clipboard');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#2B1B17]/20 text-xs font-semibold text-[#2B1B17] cursor-pointer"
            >
              <Copy className="w-4 h-4" /> Copy Brief Summary
            </button>
            <button
              type="button"
              onClick={() => setSubmittedRecord(null)}
              className="px-4 py-3 text-xs font-semibold text-[#5B1424] hover:underline cursor-pointer"
            >
              Create Another Request
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 bg-white rounded-3xl border border-[#2B1B17]/10 p-6 sm:p-8 shadow-sm space-y-7"
          >
            {/* Step 1: Solution Mode */}
            <div>
              <p className="text-xs uppercase tracking-wider font-bold text-[#5B1424] mb-3">
                1. What are we creating together?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    id: 'individual-hamper',
                    icon: Heart,
                    title: 'Personal Bespoke Gift',
                    desc: 'Custom hamper or keepsake for someone special',
                  },
                  {
                    id: 'corporate-branding',
                    icon: Briefcase,
                    title: 'Corporate & Team Kits',
                    desc: 'Logo-branded onboarding, client & festive sets',
                  },
                  {
                    id: 'wedding-events',
                    icon: Gift,
                    title: 'Weddings & Return Favors',
                    desc: 'Monogrammed boxed gifts for milestone events',
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setSolutionType(opt.id as CustomSolutionInquiry['solutionType'])
                    }
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      solutionType === opt.id
                        ? 'border-[#2B1B17] bg-[#2B1B17]/5 ring-1 ring-[#2B1B17]'
                        : 'border-[#2B1B17]/12 hover:border-[#D49B7E]'
                    }`}
                  >
                    <opt.icon className="w-5 h-5 text-[#5B1424] mb-2" />
                    <p className="text-sm font-bold text-[#2B1B17]">{opt.title}</p>
                    <p className="text-[11px] text-[#6B534B] mt-0.5">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Occasion, Quantity, Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1.5">
                  Occasion
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm bg-[#FFF8F4]/60 outline-none"
                >
                  <option>Anniversary / Personal Milestone</option>
                  <option>Birthday Surprise</option>
                  <option>Employee Onboarding / Appreciation</option>
                  <option>Festive / Diwali Corporate Gifting</option>
                  <option>Wedding Invitation / Return Favors</option>
                  <option>Other Special Occasion</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1.5">
                  Estimated Quantity
                </label>
                <select
                  value={quantityTier}
                  onChange={(e) => setQuantityTier(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm bg-[#FFF8F4]/60 outline-none"
                >
                  <option>1–5 Bespoke Boxes</option>
                  <option>10–25 Sets</option>
                  <option>26–100 Sets</option>
                  <option>100–500 Sets</option>
                  <option>500+ Enterprise Order</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1.5">
                  Target Budget per Gift
                </label>
                <select
                  value={budgetPerGift}
                  onChange={(e) => setBudgetPerGift(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm bg-[#FFF8F4]/60 outline-none"
                >
                  <option>Under ₹500 per gift</option>
                  <option>₹500 – ₹1,500 per gift</option>
                  <option>₹1,500 – ₹2,500 per gift</option>
                  <option>₹2,500 – ₹5,000+ Luxury Tier</option>
                </select>
              </div>
            </div>

            {/* Step 3: Items to Include */}
            <div>
              <p className="text-xs uppercase tracking-wider font-bold text-[#5B1424] mb-2.5">
                2. Pick gift items you want to include or customize
              </p>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_ITEMS.map((cat) => {
                  const active = selectedCategories.includes(cat.name);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.name)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2B1B17] text-white border-[#2B1B17]'
                          : 'bg-[#FFF8F4] text-[#2B1B17] border-[#2B1B17]/15 hover:border-[#D49B7E]'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Notes & Reference Upload */}
            <div className="space-y-3">
              <label className="block text-xs uppercase tracking-wider font-bold text-[#5B1424]">
                3. Describe your customisation idea
              </label>
              <textarea
                rows={4}
                required
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="Tell us about colors, names/logos to engrave, box theme, or specific items you'd like combined..."
                className="w-full px-4 py-3 rounded-2xl border border-[#2B1B17]/15 bg-[#FFF8F4]/50 text-sm outline-none focus:border-[#2B1B17]"
              />
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#2B1B17]/30 bg-[#FFF8F4] text-xs font-semibold text-[#2B1B17] cursor-pointer hover:bg-[#F6EBE4]">
                <Upload className="w-4 h-4 text-[#5B1424]" />
                <span>
                  {referenceFileName
                    ? `Attached: ${referenceFileName}`
                    : 'Attach Reference Photo / Company Logo (Optional)'}
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => setReferenceFileName(e.target.files?.[0]?.name ?? '')}
                  className="hidden"
                />
              </label>
            </div>

            {/* Step 5: Contact Info */}
            <div className="pt-4 border-t border-[#2B1B17]/10 space-y-4">
              <p className="text-xs uppercase tracking-wider font-bold text-[#5B1424]">
                4. Where should we send your design mockup &amp; quote?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Full Name *"
                  className="px-4 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Company / Event Name (Optional)"
                  className="px-4 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="px-4 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number *"
                  className="px-4 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Delivery City *"
                  className="px-4 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#2B1B17] text-white text-sm font-semibold hover:bg-[#442A24] shadow-md cursor-pointer transition-colors"
              >
                Submit Custom Solution Request
              </button>
            </div>
          </form>

          {/* Right Live Preview & Real Showcase */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl overflow-hidden bg-white border border-[#2B1B17]/10 shadow-sm">
              <img
                src={
                  solutionType === 'corporate-branding'
                    ? '/images/corporate-gifts.jpg'
                    : solutionType === 'wedding-events'
                    ? '/images/keychains-box.jpg'
                    : '/images/signature-hamper.jpg'
                }
                alt="Custom Gift Preview"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-5 space-y-3">
                <h3 className="font-display text-2xl font-bold text-[#2B1B17]">
                  Your Live Brief Summary
                </h3>
                <div className="text-xs space-y-1.5 text-[#6B534B]">
                  <p>
                    <strong className="text-[#2B1B17]">Occasion:</strong> {occasion}
                  </p>
                  <p>
                    <strong className="text-[#2B1B17]">Volume:</strong> {quantityTier}
                  </p>
                  <p>
                    <strong className="text-[#2B1B17]">Budget:</strong> {budgetPerGift}
                  </p>
                  <p>
                    <strong className="text-[#2B1B17]">Selected Items:</strong>{' '}
                    {selectedCategories.length > 0
                      ? selectedCategories.join(', ')
                      : 'None selected yet'}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#2B1B17] text-[#FFF8F4] space-y-2 text-xs">
              <p className="font-display text-lg font-bold text-white">Direct Studio Desk</p>
              <p className="text-[#FFF8F4]/80">{BUSINESS_INFO.address}</p>
              <p className="text-[#F0CFC0] font-semibold">{BUSINESS_INFO.email}</p>
              <p className="text-[#FFF8F4]/70">{BUSINESS_INFO.hours}</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
