import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Gift,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Upload,
} from 'lucide-react';
import { ProductCard } from '../components/shop/ProductCard';
import { SectionHeading } from '../components/common/SectionHeading';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO } from '../data/content';
import { PRODUCTS } from '../data/products';
import { discountPercent, estimateDeliveryByPin, formatINR } from '../utils/format';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const { addToCart, toggleWishlist, isWishlisted, reviews, addReview } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(
    (product?.variants.find((v) => v.price === product.price) ?? product?.variants[0])?.id ?? ''
  );
  const [quantity, setQuantity] = useState(1);

  // Personalization state
  const [customText, setCustomText] = useState('');
  const [photoFileName, setPhotoFileName] = useState('');
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState('');
  const [giftWrap, setGiftWrap] = useState(true);
  const [giftMessage, setGiftMessage] = useState('');

  // PIN Delivery check
  const [pinInput, setPinInput] = useState('110045');
  const [pinResult, setPinResult] = useState(() => estimateDeliveryByPin('110045'));

  // Tabs & Review form
  const [activeTab, setActiveTab] = useState<'story' | 'specs' | 'reviews'>('story');
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewCity, setReviewCity] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const productReviews = useMemo(
    () => (product ? reviews.filter((r) => r.productId === product.id) : []),
    [reviews, product]
  );

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#2B1B17]">Gift Not Found</h1>
        <p className="text-sm text-[#6B534B] mt-2">
          This item may have moved or been updated in our studio catalog.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-6 px-6 py-3 rounded-full bg-[#2B1B17] text-white text-sm font-semibold"
        >
          Back to All Gifts
        </Link>
      </div>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const pct = discountPercent(activeVariant.price, activeVariant.mrp);
  const saved = isWishlisted(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoPreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = () => {
    addToCart(product, activeVariant.label, activeVariant.price, activeVariant.mrp, quantity, {
      customText: customText.trim() || undefined,
      photoFileName: photoFileName || undefined,
      photoPreviewUrl: photoPreviewUrl || undefined,
      giftWrap,
      giftMessage: giftMessage.trim() || undefined,
    });
  };

  const handlePinCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setPinResult(estimateDeliveryByPin(pinInput));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    addReview({
      productId: product.id,
      author: reviewAuthor.trim(),
      city: reviewCity.trim() || 'India',
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewAuthor('');
    setReviewCity('');
    setReviewComment('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-[#6B534B] mb-6 overflow-x-auto whitespace-nowrap">
        <Link to="/" className="hover:text-[#2B1B17]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/shop?category=${product.category}`} className="hover:text-[#2B1B17]">
          {product.categoryLabel}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#2B1B17] font-semibold truncate">{product.name}</span>
      </nav>

      {/* Main 2-Column Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Real Photograph Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#F6EBE4] border border-[#2B1B17]/10 shadow-sm">
            <img
              src={product.gallery[activeImageIdx] ?? product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2B1B17]/90 text-[#F0CFC0] text-xs font-semibold">
                {product.badge}
              </span>
            )}
          </div>

          {product.gallery.length > 1 && (
            <div className="flex gap-3">
              {product.gallery.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActiveImageIdx(i)}
                  className={`w-24 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    i === activeImageIdx ? 'border-[#5B1424] shadow-sm' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Emotional Story Callout */}
          <div className="p-5 rounded-2xl bg-[#FFFCFA] border border-[#D49B7E]/35">
            <p className="font-['Dancing_Script'] text-2xl text-[#5B1424]">Why it feels special</p>
            <p className="text-sm text-[#6B534B] leading-relaxed mt-1">{product.emotionalStory}</p>
          </div>
        </div>

        {/* Right: Variant & Personalization Studio */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
                {product.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B1B17]">
                <Star className="w-4 h-4 fill-[#D49B7E] text-[#D49B7E]" />
                {product.rating.toFixed(1)} ({product.reviewCount + productReviews.length} reviews)
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1B17] mt-1.5 leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-[#6B534B] mt-2">{product.subtitle}</p>
          </div>

          {/* Price Block */}
          <div className="flex items-baseline gap-3 pb-4 border-b border-[#2B1B17]/10">
            <span className="text-3xl font-bold text-[#2B1B17]">
              {formatINR(activeVariant.price)}
            </span>
            {activeVariant.mrp > activeVariant.price && (
              <>
                <span className="text-base text-[#6B534B] line-through">
                  {formatINR(activeVariant.mrp)}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#5B1424] text-white text-xs font-semibold">
                  Save {pct}%
                </span>
              </>
            )}
            <span className="text-xs text-[#6B534B] ml-auto">Inclusive of all taxes</span>
          </div>

          {/* Variant Selector */}
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-[#2B1B17] mb-2.5">
              Select Edition / Size
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.variants.map((v) => {
                const selected = v.id === activeVariant.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-[#2B1B17] bg-[#2B1B17]/5 ring-1 ring-[#2B1B17]'
                        : 'border-[#2B1B17]/15 bg-white hover:border-[#D49B7E]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#2B1B17]">{v.label}</span>
                      <span className="text-xs font-bold text-[#5B1424]">{formatINR(v.price)}</span>
                    </div>
                    {v.note && <p className="text-[11px] text-[#6B534B] mt-1">{v.note}</p>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Personalization Studio */}
          <div className="p-5 rounded-2xl bg-white border border-[#D49B7E]/50 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#2B1B17] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D49B7E]" />
                Personalize Your Gift
              </h2>
              <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Included Free
              </span>
            </div>

            {product.allowsCustomText && (
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="customText" className="font-semibold text-[#2B1B17]">
                    Custom Name / Engraving / Print Note
                  </label>
                  <span className="text-[#6B534B]">
                    {customText.length}/{product.maxTextLength}
                  </span>
                </div>
                <input
                  id="customText"
                  type="text"
                  maxLength={product.maxTextLength}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder={product.textPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 bg-[#FFF8F4]/60 text-sm outline-none focus:border-[#2B1B17]"
                />
              </div>
            )}

            {product.allowsPhotoUpload && (
              <div>
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1.5">
                  Upload Your Photo or Logo (Optional — or email later with Order ID)
                </label>
                <div className="flex items-center gap-3">
                  <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-dashed border-[#2B1B17]/30 bg-[#FFF8F4] hover:bg-[#F6EBE4] text-xs font-semibold text-[#2B1B17] cursor-pointer transition-colors">
                    <Upload className="w-4 h-4 text-[#5B1424]" />
                    <span className="truncate">
                      {photoFileName ? `Selected: ${photoFileName}` : 'Choose JPG / PNG Photo'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  {photoPreviewUrl && (
                    <img
                      src={photoPreviewUrl}
                      alt="Uploaded preview"
                      className="w-12 h-12 rounded-xl object-cover border border-[#D49B7E]"
                    />
                  )}
                </div>
              </div>
            )}

            {/* Luxury Gift Wrap + Personal Card Note */}
            <div className="pt-2 border-t border-[#2B1B17]/10 space-y-2.5">
              <label className="flex items-center justify-between text-xs cursor-pointer">
                <span className="flex items-center gap-2 font-semibold text-[#2B1B17]">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="accent-[#5B1424]"
                  />
                  Add Satin Ribbon Gift Wrapping + Wax-Sealed Card
                </span>
                <span className="font-bold text-[#5B1424]">+{formatINR(BUSINESS_INFO.giftWrapFee)}</span>
              </label>

              <textarea
                rows={2}
                value={giftMessage}
                onChange={(e) => setGiftMessage(e.target.value)}
                placeholder="Write a heartfelt message for the greeting card (optional)..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#2B1B17]/15 bg-[#FFF8F4]/60 text-xs outline-none focus:border-[#2B1B17]"
              />
            </div>
          </div>

          {/* Quantity + Add to Bag + Wishlist */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center border border-[#2B1B17]/20 rounded-full bg-white px-1 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 rounded-full hover:bg-[#FFF8F4] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 text-sm font-bold text-[#2B1B17]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2 rounded-full hover:bg-[#FFF8F4] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="btn-press flex-1 min-w-[200px] py-3.5 px-6 rounded-full bg-[#2B1B17] text-white text-sm font-semibold hover:bg-[#442A24] shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#F0CFC0]" />
              Add to Gift Bag — {formatINR(activeVariant.price * quantity)}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={`btn-press p-3.5 rounded-full border cursor-pointer ${
                saved
                  ? 'bg-[#5B1424] border-[#5B1424] text-white'
                  : 'border-[#2B1B17]/20 bg-white text-[#2B1B17] hover:bg-[#FFF8F4]'
              }`}
              aria-label="Toggle wishlist"
            >
              <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>

          {product.isBulkEligible && (
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F6EBE4] border border-[#D49B7E]/40 text-xs">
              <span className="text-[#2B1B17] font-medium flex items-center gap-2">
                <Gift className="w-4 h-4 text-[#5B1424] shrink-0" />
                Ordering 10+ units for weddings or corporate gifting?
              </span>
              <Link
                to="/custom-solutions"
                className="font-bold text-[#5B1424] underline underline-offset-2 shrink-0"
              >
                Get Bulk Quote →
              </Link>
            </div>
          )}

          {/* Delivery PIN Checker */}
          <div className="p-4 rounded-2xl bg-white border border-[#2B1B17]/10 space-y-2.5">
            <form onSubmit={handlePinCheck} className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#5B1424] shrink-0" />
              <input
                type="text"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter 6-digit PIN"
                className="flex-1 text-xs sm:text-sm outline-none bg-transparent font-medium"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-lg bg-[#FFF8F4] border border-[#2B1B17]/15 text-xs font-semibold text-[#2B1B17] hover:bg-[#F6EBE4] cursor-pointer"
              >
                Check Delivery
              </button>
            </form>
            <p className={`text-xs flex items-center gap-1.5 ${pinResult.valid ? 'text-emerald-700' : 'text-[#5B1424]'}`}>
              <Truck className="w-3.5 h-3.5 shrink-0" />
              <span>
                {pinResult.message} {pinResult.eta && <strong>({pinResult.eta})</strong>}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Details / Specifications / Reviews Tabs */}
      <div className="mt-12 pt-8 border-t border-[#2B1B17]/10">
        <div className="flex items-end gap-5 sm:gap-7 border-b border-[#2B1B17]/10 mb-6 overflow-x-auto no-scrollbar">
          {[
            { id: 'story', label: 'Description & Highlights' },
            { id: 'specs', label: 'Specifications' },
            { id: 'reviews', label: `Reviews (${productReviews.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`pb-3 px-0.5 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#5B1424] text-[#2B1B17]'
                  : 'border-transparent text-[#6B534B] hover:text-[#2B1B17]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'story' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="font-display text-2xl font-bold text-[#2B1B17]">Craftsmanship &amp; Details</h3>
              <p className="text-sm text-[#6B534B] leading-relaxed">{product.description}</p>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2B1B17] pt-2">
                <ShieldCheck className="w-4 h-4 text-[#D49B7E]" />
                Quality inspected at Mahavir Enclave Studio, Delhi 110045
              </div>
            </div>
            <ul className="space-y-2.5 bg-white p-6 rounded-2xl border border-[#2B1B17]/10">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-[#2B1B17]">
                  <Check className="w-4 h-4 text-[#5B1424] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="max-w-2xl bg-white rounded-2xl border border-[#2B1B17]/10 overflow-hidden">
            {Object.entries(product.specifications).map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-3 gap-4 px-5 py-3.5 text-sm border-b last:border-b-0 border-[#2B1B17]/8"
              >
                <span className="font-semibold text-[#2B1B17]">{k}</span>
                <span className="col-span-2 text-[#6B534B]">{v}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              {productReviews.length === 0 ? (
                <p className="text-sm text-[#6B534B]">No reviews for this item yet. Be the first to share your unboxing experience!</p>
              ) : (
                productReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-5 rounded-2xl bg-white border border-[#2B1B17]/10 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-[#2B1B17]">
                        {rev.author}{' '}
                        <span className="font-normal text-xs text-[#6B534B]">• {rev.city}</span>
                      </p>
                      <span className="text-xs text-[#6B534B]">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#D49B7E]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-[#2B1B17] leading-relaxed">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleReviewSubmit}
              className="lg:col-span-5 p-6 rounded-2xl bg-white border border-[#2B1B17]/10 space-y-3 h-fit"
            >
              <h3 className="font-display text-xl font-bold text-[#2B1B17]">Write a Review</h3>
              <input
                type="text"
                required
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
                placeholder="Your Name *"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none"
              />
              <input
                type="text"
                value={reviewCity}
                onChange={(e) => setReviewCity(e.target.value)}
                placeholder="City (e.g. Delhi, Mumbai)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none"
              />
              <select
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none"
              >
                <option value={5}>5 Stars — Loved It</option>
                <option value={4}>4 Stars — Very Good</option>
                <option value={3}>3 Stars — Good</option>
              </select>
              <textarea
                rows={3}
                required
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="How did the recipient react?"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#2B1B17] text-white text-sm font-semibold hover:bg-[#442A24] cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Related Gifts */}
      <div className="mt-12 pt-9 border-t border-[#2B1B17]/10">
        <div className="mb-6">
          <SectionHeading
            eyebrow="Curated For You"
            title="You May Also Love Gifting"
            accentWord="Love Gifting"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};
