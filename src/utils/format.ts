export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function discountPercent(price: number, mrp: number): number {
  if (mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function estimateDeliveryByPin(pin: string): {
  valid: boolean;
  message: string;
  eta: string;
} {
  const cleaned = pin.trim();
  if (!/^[1-9][0-9]{5}$/.test(cleaned)) {
    return {
      valid: false,
      message: 'Please enter a valid 6-digit Indian PIN code.',
      eta: '',
    };
  }
  if (cleaned.startsWith('11') || cleaned.startsWith('12') || cleaned.startsWith('201')) {
    return {
      valid: true,
      message: `Express dispatch from Mahavir Enclave, Delhi to ${cleaned}.`,
      eta: '1–2 business days (Delhi NCR Priority)',
    };
  }
  if (['1', '2', '3', '4', '5', '6', '7', '8'].includes(cleaned[0])) {
    return {
      valid: true,
      message: `Pan-India insured delivery available to PIN ${cleaned}.`,
      eta: '3–5 business days',
    };
  }
  return {
    valid: true,
    message: `Available via Speed Post / Courier to PIN ${cleaned}.`,
    eta: '5–7 business days',
  };
}
