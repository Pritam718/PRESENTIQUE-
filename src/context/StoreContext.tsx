import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_REVIEWS } from '../data/products';
import { BUSINESS_INFO, PROMO_CODES } from '../data/content';
import type {
  CartItem,
  CustomSolutionInquiry,
  OrderRecord,
  PersonalizationDetails,
  Product,
  ProductReview,
} from '../types';

interface ToastState {
  id: number;
  message: string;
  tone: 'success' | 'info';
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  reviews: ProductReview[];
  orders: OrderRecord[];
  inquiries: CustomSolutionInquiry[];
  isCartOpen: boolean;
  isWelcomeOpen: boolean;
  promoCode: string;
  toast: ToastState | null;
  cartCount: number;
  cartSubtotal: number;
  giftWrapTotal: number;
  discountAmount: number;
  openCart: () => void;
  closeCart: () => void;
  openWelcome: () => void;
  closeWelcome: () => void;
  addToCart: (
    product: Product,
    variantLabel: string,
    unitPrice: number,
    mrp: number,
    quantity?: number,
    personalization?: PersonalizationDetails
  ) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  toggleGiftWrapOnItem: (cartItemId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  addReview: (review: Omit<ProductReview, 'id' | 'date'>) => void;
  placeOrder: (order: Omit<OrderRecord, 'orderId' | 'createdAt'>) => OrderRecord;
  submitCustomInquiry: (
    inquiry: Omit<CustomSolutionInquiry, 'ticketId' | 'submittedAt'>
  ) => CustomSolutionInquiry;
  showToast: (message: string, tone?: 'success' | 'info') => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  cart: 'presentique_cart_v1',
  wishlist: 'presentique_wishlist_v1',
  reviews: 'presentique_reviews_v1',
  orders: 'presentique_orders_v1',
  inquiries: 'presentique_inquiries_v1',
  promo: 'presentique_promo_v1',
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => loadJSON(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => loadJSON(STORAGE_KEYS.wishlist, []));
  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    loadJSON(STORAGE_KEYS.reviews, INITIAL_REVIEWS)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadJSON(STORAGE_KEYS.orders, []));
  const [inquiries, setInquiries] = useState<CustomSolutionInquiry[]>(() =>
    loadJSON(STORAGE_KEYS.inquiries, [])
  );
  const [promoCode, setPromoCode] = useState<string>(() => loadJSON(STORAGE_KEYS.promo, ''));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(true);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(promoCode));
  }, [promoCode]);

  const showToast = (message: string, tone: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ id, message, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  };

  const addToCart: StoreContextValue['addToCart'] = (
    product,
    variantLabel,
    unitPrice,
    mrp,
    quantity = 1,
    personalization = { giftWrap: false }
  ) => {
    const sig = `${product.id}__${variantLabel}__${personalization.customText ?? ''}__${
      personalization.photoFileName ?? ''
    }__${personalization.giftWrap ? 'wrap' : 'nowrap'}__${personalization.giftMessage ?? ''}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === sig);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === sig ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          cartItemId: sig,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          variantLabel,
          unitPrice,
          mrp,
          quantity,
          personalization,
        },
      ];
    });
    setIsCartOpen(true);
    showToast(`Added "${product.name}" to your gift bag`);
  };

  const updateCartQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    showToast('Removed item from gift bag', 'info');
  };

  const toggleGiftWrapOnItem = (cartItemId: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId
          ? {
              ...item,
              personalization: {
                ...item.personalization,
                giftWrap: !item.personalization.giftWrap,
              },
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from saved gifts' : 'Saved to your wishlist', exists ? 'info' : 'success');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );
  const giftWrapTotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) =>
          sum + (item.personalization.giftWrap ? BUSINESS_INFO.giftWrapFee * item.quantity : 0),
        0
      ),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!promoCode) return 0;
    const rule = PROMO_CODES[promoCode.toUpperCase()];
    if (!rule || cartSubtotal < rule.minSubtotal) return 0;
    return Math.round((cartSubtotal * rule.percent) / 100);
  }, [promoCode, cartSubtotal]);

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const rule = PROMO_CODES[normalized];
    if (!rule) {
      return { ok: false, message: 'Invalid code. Try PRESENT10 or HAPPY15.' };
    }
    if (cartSubtotal < rule.minSubtotal) {
      return {
        ok: false,
        message: `${normalized} requires a minimum gift subtotal of ₹${rule.minSubtotal}.`,
      };
    }
    setPromoCode(normalized);
    showToast(`Applied ${normalized} (${rule.label})`);
    return { ok: true, message: `${normalized} applied — ${rule.label}` };
  };

  const clearPromoCode = () => setPromoCode('');

  const addReview = (review: Omit<ProductReview, 'id' | 'date'>) => {
    const newRev: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setReviews((prev) => [newRev, ...prev]);
    showToast('Thank you! Your review has been published.');
  };

  const placeOrder: StoreContextValue['placeOrder'] = (payload) => {
    const order: OrderRecord = {
      ...payload,
      orderId: `PRQ-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [order, ...prev]);
    clearCart();
    return order;
  };

  const submitCustomInquiry: StoreContextValue['submitCustomInquiry'] = (payload) => {
    const record: CustomSolutionInquiry = {
      ...payload,
      ticketId: `PRQ-CUST-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toISOString(),
    };
    setInquiries((prev) => [record, ...prev]);
    showToast(`Custom request ${record.ticketId} created!`);
    return record;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        reviews,
        orders,
        inquiries,
        isCartOpen,
        isWelcomeOpen,
        promoCode,
        toast,
        cartCount,
        cartSubtotal,
        giftWrapTotal,
        discountAmount,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        openWelcome: () => setIsWelcomeOpen(true),
        closeWelcome: () => setIsWelcomeOpen(false),
        addToCart,
        updateCartQuantity,
        removeFromCart,
        toggleGiftWrapOnItem,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyPromoCode,
        clearPromoCode,
        addReview,
        placeOrder,
        submitCustomInquiry,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
