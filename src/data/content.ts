import type { GiftCategory, OccasionTag } from '../types';

export const BUSINESS_INFO = {
  brandName: 'PRESENTIQUE',
  tagline: 'Gifts • Prints • More',
  motto: 'Present More Happiness',
  address: 'Mahavir Enclave Gali No 7, Delhi 110045',
  email: 'hellopresentique@gmail.com',
  hours: 'Mon – Sat, 10:00 AM – 7:30 PM IST',
  freeShippingThreshold: 1499,
  standardShippingFee: 79,
  expressShippingFee: 149,
  giftWrapFee: 99,
};

export const PROMO_CODES: Record<string, { percent: number; label: string; minSubtotal: number }> = {
  PRESENT10: { percent: 10, label: '10% off your order', minSubtotal: 499 },
  HAPPY15: { percent: 15, label: '15% off orders above ₹1,999', minSubtotal: 1999 },
};

export const CATEGORY_ITEMS: Array<{
  id: GiftCategory;
  name: string;
  tagline: string;
  image: string;
}> = [
  {
    id: 'signature-hampers',
    name: 'Signature Hampers',
    tagline: 'Ribboned all-in-one celebration boxes',
    image: '/images/signature-hamper.jpg',
  },
  {
    id: 'led-photo-gifts',
    name: 'LED Photo Cubes',
    tagline: 'Warm glowing acrylic memories',
    image: '/images/photo-cube.jpg',
  },
  {
    id: 'photo-frames',
    name: 'Photo Frames',
    tagline: 'Wood, floral & family collages',
    image: '/images/photo-frames.jpg',
  },
  {
    id: 'phone-covers',
    name: 'Phone Covers',
    tagline: 'Custom photos & gold monograms',
    image: '/images/phone-covers.jpg',
  },
  {
    id: 'corporate-gifts',
    name: 'Corporate Suites',
    tagline: 'Logo-engraved executive sets',
    image: '/images/corporate-gifts.jpg',
  },
  {
    id: 'custom-apparel',
    name: 'Custom T-Shirts',
    tagline: '180 GSM cotton memory prints',
    image: '/images/custom-tshirts.jpg',
  },
  {
    id: 'keychains-keepsakes',
    name: 'Keychains & Boxes',
    tagline: 'Resin, wood & metal tokens',
    image: '/images/keychains-box.jpg',
  },
];

export const OCCASION_CARDS: Array<{
  occasion: OccasionTag;
  title: string;
  subtitle: string;
  image: string;
}> = [
  {
    occasion: 'Anniversary & Love',
    title: 'Anniversaries & Love',
    subtitle: 'Heart LED lamps, couple frames & hampers',
    image: '/images/signature-hamper.jpg',
  },
  {
    occasion: 'Birthday',
    title: 'Birthday Surprises',
    subtitle: 'Glowing photo cubes, tees & custom cases',
    image: '/images/photo-cube.jpg',
  },
  {
    occasion: 'Corporate & Teams',
    title: 'Corporate & Onboarding',
    subtitle: 'Logo-engraved flasks, diaries & tech kits',
    image: '/images/corporate-gifts.jpg',
  },
  {
    occasion: 'Family & Home',
    title: 'Family & Home',
    subtitle: 'Collage frames & warm bedside keepsakes',
    image: '/images/photo-frames.jpg',
  },
  {
    occasion: 'Wedding & Return Gifts',
    title: 'Weddings & Favors',
    subtitle: 'Velvet-lined boxed keychains & custom sets',
    image: '/images/keychains-box.jpg',
  },
  {
    occasion: 'Everyday Keepsakes',
    title: 'Everyday Personalised',
    subtitle: 'Phone covers & keepsakes carried daily',
    image: '/images/phone-covers.jpg',
  },
];

export const CUSTOMER_STORIES = [
  {
    quote:
      'Opening the emerald box felt like unwrapping a piece of our own story. Every single print—from the mug to the wooden frame—had zero blur and felt thoughtfully packed.',
    name: 'Shreya & Siddharth Nair',
    location: 'Bengaluru',
    gift: 'The Heirloom Signature Gift Hamper',
  },
  {
    quote:
      'We asked Presentique for 80 custom onboarding hampers with our startup logo and individual employee names. They sent a mockup within hours and delivered across 14 cities.',
    name: 'Vikramaditya Mehta',
    location: 'New Delhi',
    gift: 'Corporate Executive Gifting Suite',
  },
  {
    quote:
      'My mother teared up seeing our family photos light up on the LED cube. It sits on her bedside table every night now.',
    name: 'Ritika Banerjee',
    location: 'Mumbai',
    gift: 'Personalised Glowing LED Photo Cube',
  },
];

export const HOME_FAQS = [
  {
    q: 'How do I share my photos or logo after placing an order?',
    a: 'You can attach your photo or logo directly on the product page before adding to bag, or email high-resolution files with your Order ID to hellopresentique@gmail.com. Our Delhi studio team sends a quick layout check when needed before printing.',
  },
  {
    q: 'Can I request a completely custom gift hamper or corporate bulk order?',
    a: 'Yes! Visit our Custom Solutions Studio (/custom-solutions) to pick your occasion, items, budget per gift, and quantity (from 1 bespoke hamper up to 5,000+ corporate kits). You get an instant reference ticket and tailored quotation.',
  },
  {
    q: 'How long does personalization and Pan-India delivery take?',
    a: 'Most personalized keepsakes are crafted at our Mahavir Enclave, Delhi studio within 24–48 hours. Delivery takes 1–2 business days across Delhi NCR and 3–5 business days across major Indian cities.',
  },
  {
    q: 'Do you include gift wrapping and hide prices for direct surprise delivery?',
    a: 'Yes! Every checkout lets you enable a price-hidden gift receipt and attach a handwritten-style personal note, plus optional satin ribbon luxury wrapping.',
  },
];
