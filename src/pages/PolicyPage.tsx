import React from 'react';
import { BUSINESS_INFO } from '../data/content';

interface PolicyPageProps {
  type: 'shipping' | 'privacy' | 'terms';
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ type }) => {
  const content = {
    shipping: {
      title: 'Shipping, Dispatch & Returns Policy',
      sections: [
        {
          h: 'Crafting & Dispatch Timelines',
          p: 'Personalized keepsakes are crafted at our Mahavir Enclave, Delhi 110045 studio within 24–48 business hours after photo/text confirmation. Corporate bulk orders follow the timeline agreed in your custom quotation.',
        },
        {
          h: 'Pan-India Delivery',
          p: 'Orders above ₹1,499 qualify for free standard insured delivery across India. Delhi NCR deliveries typically arrive within 1–2 business days; metro and Tier-2/3 cities take 3–5 business days.',
        },
        {
          h: 'Damaged Item Replacement',
          p: 'Because every personalized item is custom-made for you, we cannot accept returns for change-of-mind. However, if any item arrives damaged in transit or has a printing error on our part, email an unboxing photo to hellopresentique@gmail.com within 48 hours of delivery for a free replacement.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      sections: [
        {
          h: 'Your Personal Photographs & Designs',
          p: 'Photos and logos uploaded for custom printing or engraving are used solely to produce your PRESENTIQUE order and are never shared publicly or with third parties without your explicit permission.',
        },
        {
          h: 'Order & Contact Information',
          p: 'We collect your name, delivery address, phone number, and email strictly to fulfill your gift orders, send dispatch updates, and respond to custom solution requests.',
        },
        {
          h: 'Contact for Privacy Questions',
          p: `For any privacy or data deletion request, write to ${BUSINESS_INFO.email} or visit ${BUSINESS_INFO.address}.`,
        },
      ],
    },
    terms: {
      title: 'Terms of Service',
      sections: [
        {
          h: 'Personalization Accuracy',
          p: 'Please verify spelling, dates, phone models, and photo quality before placing your order. Our team performs basic brightness and crop optimization so your print looks crisp.',
        },
        {
          h: 'Pricing & Taxes',
          p: 'All displayed retail prices are in Indian Rupees (INR) and inclusive of applicable taxes. Bulk corporate orders are eligible for GST invoicing.',
        },
        {
          h: 'Studio Jurisdiction',
          p: `PRESENTIQUE operates from ${BUSINESS_INFO.address}. Any disputes are subject to Delhi jurisdiction.`,
        },
      ],
    },
  }[type];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
        PRESENTIQUE Store Policies
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1B17] mt-1 mb-8">
        {content.title}
      </h1>
      <div className="space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-[#2B1B17]/10">
        {content.sections.map((s) => (
          <section key={s.h} className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold text-[#2B1B17]">{s.h}</h2>
            <p className="text-sm text-[#6B534B] leading-relaxed">{s.p}</p>
          </section>
        ))}
      </div>
    </div>
  );
};
