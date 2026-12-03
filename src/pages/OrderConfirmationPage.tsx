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
        <h1 className="font-display text-3xl font-bold text-[#0B2240]">Order Receipt Not Found</h1>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 rounded-full bg-[#0B2240] text-white text-sm font-semibold"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="p-7 sm:p-10 rounded-3xl bg-white border border-[#C99E48]/60 shadow-xl space-y-6 animate-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#0B2240]/10 pb-6">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7 text-emerald-700" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#5B1424]">
                Order Confirmed • {order.orderId}
              </span>
              <h1 className="font-display text-3xl font-bold text-[#0B2240]">
                Thank You, {order.customer.fullName}!
              </h1>
              <p className="text-xs text-[#57534E] mt-1">
                Our Delhi personalization studio has received your gift order.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0B2240]/20 text-xs font-semibold text-[#0B2240] hover:bg-[#FAF6F0] cursor-pointer self-start"
          >
            <Printer className="w-3.5 h-3.5" /> Print Receipt
          </button>
        </div>

        {/* Shipping & Payment Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-[#FAF6F0] space-y-1">
            <p className="font-bold text-[#0B2240] uppercase tracking-wider text-[10px]">
              Delivering To
            </p>
            <p className="font-semibold text-sm text-[#0B2240]">{order.shipping.recipientName}</p>
            <p className="text-[#57534E]">{order.shipping.addressLine}</p>
            <p className="text-[#57534E]">
              {order.shipping.city}, {order.shipping.state} — {order.shipping.pinCode}
            </p>
            {order.shipping.hidePricesOnSlip && (
              <p className="text-[#5B1424] font-medium pt-1">
                ✓ Price-hidden gift packing slip enabled
              </p>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF6F0] space-y-1">
            <p className="font-bold text-[#0B2240] uppercase tracking-wider text-[10px]">
              Order Details
            </p>
            <p>
              <strong>Payment Mode:</strong> {order.paymentMethod.toUpperCase()}
            </p>
            <p>
              <strong>Delivery Speed:</strong>{' '}
              {order.shipping.deliverySpeed === 'express' ? 'Priority Express' : 'Standard Insured'}
            </p>
            <p>
              <strong>Updates sent to:</strong> {order.customer.email}
            </p>
          </div>
        </div>

        {/* Items */}
        <div className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0B2240]">Gifts in This Order</h2>
          {order.items.map((item) => (
            <div
              key={item.cartItemId}
              className="flex items-center justify-between gap-4 p-3 rounded-xl border border-[#0B2240]/10 text-xs"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-lg object-cover bg-[#F3ECE2]"
                />
                <div>
                  <p className="font-bold text-[#0B2240]">{item.name}</p>
                  <p className="text-[#57534E]">
                    {item.variantLabel} × {item.quantity}
                    {item.personalization.giftWrap ? ' • Luxury Gift Wrap' : ''}
                  </p>
                  {item.personalization.customText && (
                    <p className="text-[#5B1424]">Note: {item.personalization.customText}</p>
                  )}
                </div>
              </div>
              <span className="font-bold text-[#0B2240]">
                {formatINR(item.unitPrice * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="border-t border-[#0B2240]/10 pt-4 space-y-1.5 text-sm">
          <div className="flex justify-between text-[#57534E]">
            <span>Subtotal + Gift Wrap</span>
            <span>{formatINR(order.pricing.subtotal + order.pricing.giftWrapFee)}</span>
          </div>
          {order.pricing.discount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <span>Discount ({order.pricing.promoCode})</span>
              <span>−{formatINR(order.pricing.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-[#57534E]">
            <span>Shipping</span>
            <span>
              {order.pricing.shippingFee === 0 ? 'FREE' : formatINR(order.pricing.shippingFee)}
            </span>
          </div>
          <div className="flex justify-between font-bold text-lg text-[#0B2240] pt-2 border-t border-[#0B2240]/10">
            <span>Total</span>
            <span>{formatINR(order.pricing.total)}</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B2240] text-[#FAF6F0] text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="font-semibold flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#E2C27D]" /> Need to send extra photos?
            </p>
            <p className="text-[#FAF6F0]/75">
              Email high-res photos with ID {order.orderId} to {BUSINESS_INFO.email}
            </p>
          </div>
          <p className="flex items-center gap-1 text-[#E2C27D] shrink-0">
            <MapPin className="w-3.5 h-3.5" /> Delhi 110045
          </p>
        </div>

        <div className="text-center pt-2">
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
