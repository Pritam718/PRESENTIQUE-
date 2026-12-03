export type GiftCategory =
  | 'signature-hampers'
  | 'led-photo-gifts'
  | 'photo-frames'
  | 'phone-covers'
  | 'corporate-gifts'
  | 'custom-apparel'
  | 'keychains-keepsakes';

export type OccasionTag =
  | 'Anniversary & Love'
  | 'Birthday'
  | 'Corporate & Teams'
  | 'Family & Home'
  | 'Wedding & Return Gifts'
  | 'Everyday Keepsakes';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  mrp: number;
  note?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: GiftCategory;
  categoryLabel: string;
  occasions: OccasionTag[];
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  image: string;
  gallery: string[];
  description: string;
  emotionalStory: string;
  highlights: string[];
  specifications: Record<string, string>;
  variants: ProductVariant[];
  allowsPhotoUpload: boolean;
  allowsCustomText: boolean;
  textPlaceholder: string;
  maxTextLength: number;
  isBulkEligible: boolean;
  dispatchDays: string;
}

export interface PersonalizationDetails {
  customText?: string;
  photoFileName?: string;
  photoPreviewUrl?: string;
  giftWrap: boolean;
  giftMessage?: string;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  variantLabel: string;
  unitPrice: number;
  mrp: number;
  quantity: number;
  personalization: PersonalizationDetails;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
  };
  shipping: {
    recipientName: string;
    addressLine: string;
    landmark?: string;
    city: string;
    state: string;
    pinCode: string;
    deliverySpeed: 'standard' | 'express';
    hidePricesOnSlip: boolean;
    occasionNote?: string;
  };
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  items: CartItem[];
  pricing: {
    subtotal: number;
    giftWrapFee: number;
    discount: number;
    promoCode?: string;
    shippingFee: number;
    total: number;
  };
}

export interface CustomSolutionInquiry {
  ticketId: string;
  submittedAt: string;
  solutionType: 'individual-hamper' | 'corporate-branding' | 'wedding-events';
  occasion: string;
  quantityTier: string;
  budgetPerGift: string;
  selectedCategories: string[];
  customNotes: string;
  referenceFileName?: string;
  contactName: string;
  companyName?: string;
  email: string;
  phone: string;
  city: string;
  targetDate: string;
}
