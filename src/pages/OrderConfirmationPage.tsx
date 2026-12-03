import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, Printer } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO } from '../data/content';
import { formatINR } from '../utils/format';

export const OrderConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders } = useStore();
  const order = orders.find((o) => o.orderId === orderId);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#2B1B17]">Order Receipt Not Found</h1>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 rounded-full bg-[#2B1B17] text-white text-sm font-semibold"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(order.createdAt).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 print:max-w-none print:p-0">
      <div className="p-6 sm:p-10 rounded-3xl bg-white border border-[#D49B7E]/60 shadow-xl space-y-6 animate-fade-up print:shadow-none print:border-[#2B1B17]/20 print:rounded-xl print:p-6 print:space-y-4">
        {/* PRINT-ONLY OFFICIAL STUDIO HEADER */}
        <div className="hidden print:flex items-start justify-between gap-6 border-b-2 border-[#2B1B17] pb-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/presentique-logo.jpg"
              alt="PRESENTIQUE"
              className="w-12 h-12 rounded-lg object-contain border border-[#2B1B17]/15 p-0.5"
            />
            <div>
              <p className="font-display text-2xl font-bold text-[#2B1B17] leading-none">
                PRESENTIQUE™
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#5B1424] font-semibold mt-1">
                {BUSINESS_INFO.tagline} • {BUSINESS_INFO.motto}
              </p>
              <p className="text-[11px] text-[#6B534B] mt-1">{BUSINESS_INFO.address}</p>
              <p className="text-[11px] text-[#6B534B]">{BUSINESS_INFO.email}</p>
            </div>
          </div>

          <div className="text-right text-xs space-y-0.5">
            <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#5B1424]">
              Official Order Receipt
            </p>
            <p className="text-base font-bold text-[#2B1B17]">{order.orderId}</p>
            <p className="text-[#6B534B]">Date: {formattedDate}</p>
            <p className="font-semibold text-emerald-800">Status: Confirmed</p>
          </div>
        </div>

        {/* SCREEN-ONLY CONFIRMATION BANNER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2B1B17]/10 pb-6 print:hidden">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7 text-emerald-700" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#5B1424]">
                Order Confirmed • {order.orderId}
              </span>
              <h1 className="font-display text-3xl font-bold text-[#2B1B17]">
                Thank You, {order.customer.fullName}!
              </h1>
              <p className="text-xs text-[#6B534B] mt-1">
                Placed on {formattedDate} • Our Delhi personalization studio has received your gift order.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#2B1B17]/20 text-xs font-semibold text-[#2B1B17] hover:bg-[#FFF8F4] cursor-pointer self-start"
          >
            <Printer className="w-3.5 h-3.5" /> Print Receipt
          </button>
        </div>

        {/* Customer, Shipping & Order Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-[#FFF8F4] border border-[#2B1B17]/8 space-y-1 print:rounded-lg print:p-3">
            <p className="font-bold text-[#2B1B17] uppercase tracking-wider text-[10px]">
              Delivering To
            </p>
            <p className="font-semibold text-sm text-[#2B1B17]">{order.shipping.recipientName}</p>
            <p className="text-[#6B534B]">
              {order.shipping.addressLine}
              {order.shipping.landmark ? `, ${order.shipping.landmark}` : ''}
            </p>
            <p className="text-[#6B534B]">
              {order.shipping.city}, {order.shipping.state} — {order.shipping.pinCode}
            </p>
            {order.shipping.occasionNote && (
              <p className="text-[#2B1B17] pt-1">
                <strong>Delivery Note:</strong> {order.shipping.occasionNote}
              </p>
            )}
            {order.shipping.hidePricesOnSlip && (
              <p className="text-[#5B1424] font-medium pt-1">
                ✓ Price-hidden gift packing slip requested
              </p>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF8F4] border border-[#2B1B17]/8 space-y-1 print:rounded-lg print:p-3">
            <p className="font-bold text-[#2B1B17] uppercase tracking-wider text-[10px]">
              Customer &amp; Payment Details
            </p>
            <p className="text-[#2B1B17]">
              <strong>Ordered By:</strong> {order.customer.fullName}
            </p>
            <p className="text-[#2B1B17]">
              <strong>Phone:</strong> {order.customer.phone}
            </p>
            <p className="text-[#2B1B17]">
              <strong>Email:</strong> {order.customer.email}
            </p>
            <p className="text-[#2B1B17]">
              <strong>Payment Mode:</strong> {order.paymentMethod.toUpperCase()}
            </p>
            <p className="text-[#2B1B17]">
              <strong>Delivery Speed:</strong>{' '}
              {order.shipping.deliverySpeed === 'express'
                ? 'Priority Express (1–2 days)'
                : 'Standard Insured (3–5 days)'}
            </p>
          </div>
        </div>

        {/* Itemized Gifts */}
        <div className="space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#2B1B17] print:text-lg">
            Gifts in This Order
          </h2>
          {order.items.map((item) => (
            <div
              key={item.cartItemId}
              className="flex items-start justify-between gap-4 p-3 rounded-xl border border-[#2B1B17]/12 text-xs print:p-2.5"
            >
              <div className="flex items-start gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-lg object-cover bg-[#F6EBE4] shrink-0"
                />
                <div className="space-y-0.5">
                  <p className="font-bold text-[#2B1B17] text-sm print:text-xs">{item.name}</p>
                  <p className="text-[#6B534B]">
                    Edition: {item.variantLabel} • Qty: {item.quantity} × {formatINR(item.unitPrice)}
                    {item.personalization.giftWrap ? ' • Luxury Ribbon Gift Wrap' : ''}
                  </p>
                  {item.personalization.customText && (
                    <p className="text-[#5B1424] font-medium">
                      Custom Text/Engraving: {item.personalization.customText}
                    </p>
                  )}
                  {item.personalization.photoFileName && (
                    <p className="text-[#2B1B17]">
                      Uploaded Photo: {item.personalization.photoFileName}
                    </p>
                  )}
                  {item.personalization.giftMessage && (
                    <p className="text-[#2B1B17] italic">
                      Card Message: “{item.personalization.giftMessage}”
                    </p>
                  )}
                </div>
              </div>
              <span className="font-bold text-[#2B1B17] shrink-0">
                {formatINR(item.unitPrice * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        {/* Totals Breakdown */}
        <div className="border-t border-[#2B1B17]/15 pt-4 space-y-1.5 text-sm print:pt-3 print:text-xs">
          <div className="flex justify-between text-[#6B534B]">
            <span>Gift Subtotal</span>
            <span>{formatINR(order.pricing.subtotal)}</span>
          </div>
          {order.pricing.giftWrapFee > 0 && (
            <div className="flex justify-between text-[#6B534B]">
              <span>Luxury Satin Ribbon Gift Wrapping</span>
              <span>{formatINR(order.pricing.giftWrapFee)}</span>
            </div>
          )}
          {order.pricing.discount > 0 && (
            <div className="flex justify-between text-emerald-700 font-medium">
              <span>Promo Discount ({order.pricing.promoCode})</span>
              <span>−{formatINR(order.pricing.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-[#6B534B]">
            <span>Shipping</span>
            <span>
              {order.pricing.shippingFee === 0 ? 'FREE' : formatINR(order.pricing.shippingFee)}
            </span>
          </div>
          <div className="flex justify-between font-bold text-lg text-[#2B1B17] pt-2 border-t border-[#2B1B17]/15 print:text-base">
            <span>Grand Total</span>
            <span>{formatINR(order.pricing.total)}</span>
          </div>
        </div>

        {/* Studio Photo & Support Note (High Contrast for Print) */}
        <div className="p-4 rounded-2xl bg-[#2B1B17] text-[#FFF8F4] text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:bg-[#FFF8F4] print:text-[#2B1B17] print:border print:border-[#2B1B17]/20 print:rounded-lg print:p-3">
          <div className="space-y-0.5">
            <p className="font-semibold flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#F0CFC0] print:text-[#5B1424]" /> Need to send extra photos?
            </p>
            <p className="text-[#FFF8F4]/80 print:text-[#6B534B]">
              Email high-res photos with Order ID <strong>{order.orderId}</strong> to{' '}
              <strong>{BUSINESS_INFO.email}</strong>
            </p>
          </div>
          <p className="flex items-center gap-1 text-[#F0CFC0] print:text-[#2B1B17] shrink-0 font-medium">
            <MapPin className="w-3.5 h-3.5" /> {BUSINESS_INFO.address}
          </p>
        </div>

        <p className="hidden print:block text-center text-[11px] text-[#6B534B] pt-1">
          Thank you for choosing PRESENTIQUE™ — Present More Happiness. This is a computer-generated order confirmation receipt.
        </p>

        {/* SCREEN-ONLY BACK TO SHOP CTA */}
        <div className="text-center pt-2 print:hidden">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5B1424] text-white text-sm font-semibold"
          >
            Continue Exploring Gifts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
