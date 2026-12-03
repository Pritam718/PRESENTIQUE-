import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react';
import { PromoCodeBox } from '../components/shop/PromoCodeBox';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO } from '../data/content';
import type { OrderRecord } from '../types';
import { estimateDeliveryByPin, formatINR } from '../utils/format';

const INDIAN_STATES = [
  'Delhi',
  'Haryana',
  'Uttar Pradesh',
  'Maharashtra',
  'Karnataka',
  'West Bengal',
  'Tamil Nadu',
  'Gujarat',
  'Rajasthan',
  'Telangana',
  'Punjab',
  'Kerala',
  'Other State / UT',
];

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, giftWrapTotal, discountAmount, promoCode, placeOrder } = useStore();
  const navigate = useNavigate();

  // Step 1: Contact
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Step 2: Shipping
  const [recipientName, setRecipientName] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Delhi');
  const [pinCode, setPinCode] = useState('');
  const [deliverySpeed, setDeliverySpeed] = useState<'standard' | 'express'>('standard');
  const [hidePricesOnSlip, setHidePricesOnSlip] = useState(true);
  const [occasionNote, setOccasionNote] = useState('');

  // Step 3: Payment
  const [paymentMethod, setPaymentMethod] = useState<OrderRecord['paymentMethod']>('upi');

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#2B1B17]">
          Your bag is empty
        </h1>
        <p className="text-sm text-[#6B534B]">
          Add a personalized gift to test the complete checkout experience.
        </p>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 rounded-full bg-[#2B1B17] text-white text-sm font-semibold"
        >
          Browse Gifts
        </Link>
      </div>
    );
  }

  const shippingFee =
    deliverySpeed === 'express'
      ? BUSINESS_INFO.expressShippingFee
      : cartSubtotal >= BUSINESS_INFO.freeShippingThreshold
      ? 0
      : BUSINESS_INFO.standardShippingFee;

  const total = Math.max(0, cartSubtotal + giftWrapTotal - discountAmount + shippingFee);
  const pinEstimate = pinCode.length === 6 ? estimateDeliveryByPin(pinCode) : null;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder({
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
      },
      shipping: {
        recipientName: recipientName.trim() || fullName.trim(),
        addressLine: addressLine.trim(),
        landmark: landmark.trim() || undefined,
        city: city.trim(),
        state,
        pinCode: pinCode.trim(),
        deliverySpeed,
        hidePricesOnSlip,
        occasionNote: occasionNote.trim() || undefined,
      },
      paymentMethod,
      items: cart,
      pricing: {
        subtotal: cartSubtotal,
        giftWrapFee: giftWrapTotal,
        discount: discountAmount,
        promoCode: promoCode || undefined,
        shippingFee,
        total,
      },
    });
    navigate(`/order-confirmation/${order.orderId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1424]">
            Secure Gift Checkout
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1B17] mt-1">
            Complete Your Order
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B534B]">
          <Lock className="w-3.5 h-3.5 text-emerald-700" />
          Interactive Frontend Test Checkout — No Real Charge
        </span>
      </div>

      <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 3-Step Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1 */}
          <section className="p-6 rounded-3xl bg-white border border-[#2B1B17]/10 shadow-2xs space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#2B1B17] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#2B1B17] text-[#F0CFC0] text-xs font-sans font-bold flex items-center justify-center">
                1
              </span>
              Sender Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Aarav Verma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                  Email for Order Updates *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
              </div>
            </div>
          </section>

          {/* Step 2 */}
          <section className="p-6 rounded-3xl bg-white border border-[#2B1B17]/10 shadow-2xs space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#2B1B17] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#2B1B17] text-[#F0CFC0] text-xs font-sans font-bold flex items-center justify-center">
                2
              </span>
              Delivery Details &amp; Gifting Preferences
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                  Recipient Full Name (if sending directly as a surprise)
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Leave blank to use your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                  House / Flat / Street Address *
                </label>
                <input
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="House no., Street, Colony"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                  City / District *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. New Delhi"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                  State *
                </label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none bg-white"
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                  6-Digit PIN Code *
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  pattern="[1-9][0-9]{5}"
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  placeholder="110045"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2B1B17] mb-1">
                  Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="Near Metro / Temple"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-sm outline-none focus:border-[#2B1B17]"
                />
              </div>
            </div>

            {pinEstimate && (
              <p className="text-xs text-emerald-700 bg-emerald-50 px-3 py-2 rounded-xl flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 shrink-0" />
                {pinEstimate.message} ({pinEstimate.eta})
              </p>
            )}

            {/* Shipping Speed */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeliverySpeed('standard')}
                className={`p-3.5 rounded-xl border text-left cursor-pointer ${
                  deliverySpeed === 'standard'
                    ? 'border-[#2B1B17] bg-[#2B1B17]/5'
                    : 'border-[#2B1B17]/15'
                }`}
              >
                <div className="flex justify-between text-xs font-bold text-[#2B1B17]">
                  <span>Standard Insured Delivery</span>
                  <span>
                    {cartSubtotal >= BUSINESS_INFO.freeShippingThreshold
                      ? 'FREE'
                      : formatINR(BUSINESS_INFO.standardShippingFee)}
                  </span>
                </div>
                <p className="text-[11px] text-[#6B534B] mt-0.5">3–5 business days Pan-India</p>
              </button>
              <button
                type="button"
                onClick={() => setDeliverySpeed('express')}
                className={`p-3.5 rounded-xl border text-left cursor-pointer ${
                  deliverySpeed === 'express'
                    ? 'border-[#2B1B17] bg-[#2B1B17]/5'
                    : 'border-[#2B1B17]/15'
                }`}
              >
                <div className="flex justify-between text-xs font-bold text-[#2B1B17]">
                  <span>Priority Air / NCR Express</span>
                  <span>{formatINR(BUSINESS_INFO.expressShippingFee)}</span>
                </div>
                <p className="text-[11px] text-[#6B534B] mt-0.5">1–2 business days priority</p>
              </button>
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-[#2B1B17] pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={hidePricesOnSlip}
                onChange={(e) => setHidePricesOnSlip(e.target.checked)}
                className="accent-[#5B1424]"
              />
              This is a gift — hide prices on the printed packing slip
            </label>

            <input
              type="text"
              value={occasionNote}
              onChange={(e) => setOccasionNote(e.target.value)}
              placeholder="Special delivery / celebration note (e.g. Deliver before 6 PM for surprise)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#2B1B17]/15 text-xs outline-none"
            />
          </section>

          {/* Step 3 */}
          <section className="p-6 rounded-3xl bg-white border border-[#2B1B17]/10 shadow-2xs space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#2B1B17] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#2B1B17] text-[#F0CFC0] text-xs font-sans font-bold flex items-center justify-center">
                3
              </span>
              Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'upi', label: 'UPI (GPay, PhonePe, Paytm)', icon: Smartphone },
                { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                { id: 'netbanking', label: 'NetBanking (All Banks)', icon: ShieldCheck },
                { id: 'cod', label: 'Cash on Delivery (Select PINs)', icon: Truck },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === opt.id
                      ? 'border-[#2B1B17] bg-[#2B1B17]/5 ring-1 ring-[#2B1B17]'
                      : 'border-[#2B1B17]/15 hover:border-[#D49B7E]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === opt.id}
                    onChange={() => setPaymentMethod(opt.id as OrderRecord['paymentMethod'])}
                    className="accent-[#5B1424]"
                  />
                  <opt.icon className="w-4 h-4 text-[#5B1424]" />
                  <span className="text-xs font-semibold text-[#2B1B17]">{opt.label}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Right Summary & Place Order */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 p-6 rounded-3xl bg-white border border-[#2B1B17]/12 shadow-sm space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#2B1B17]">
              Your Gift Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>

            <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
              {cart.map((item) => (
                <div key={item.cartItemId} className="flex gap-3 text-xs pb-3 border-b border-[#2B1B17]/8">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-xl object-cover shrink-0 bg-[#F6EBE4]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[#2B1B17] truncate">{item.name}</p>
                    <p className="text-[#6B534B]">
                      {item.variantLabel} × {item.quantity}
                    </p>
                    {item.personalization.customText && (
                      <p className="text-[11px] text-[#5B1424] truncate">
                        “{item.personalization.customText}”
                      </p>
                    )}
                  </div>
                  <p className="font-bold text-[#2B1B17] shrink-0">
                    {formatINR(item.unitPrice * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            {/* Coupon Code Box */}
            <div className="pt-2 border-t border-[#2B1B17]/10">
              <PromoCodeBox />
            </div>

            <div className="space-y-2 text-sm pt-2 border-t border-[#2B1B17]/10">
              <div className="flex justify-between text-[#6B534B]">
                <span>Subtotal</span>
                <span>{formatINR(cartSubtotal)}</span>
              </div>
              {giftWrapTotal > 0 && (
                <div className="flex justify-between text-[#6B534B]">
                  <span>Gift Wrapping</span>
                  <span>{formatINR(giftWrapTotal)}</span>
                </div>
              )}
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Promo ({promoCode})</span>
                  <span>−{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B534B]">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg text-[#2B1B17] pt-3 border-t border-[#2B1B17]/10">
                <span>Grand Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-[#2B1B17] text-white text-sm font-semibold hover:bg-[#442A24] shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-[#F0CFC0]" />
              Place Gift Order ({formatINR(total)})
            </button>
            <p className="text-[11px] text-center text-[#6B534B]">
              By placing this test order, you receive an instant order receipt to verify the full purchase flow.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
};
