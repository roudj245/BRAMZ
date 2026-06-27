export interface OfferResult {
  discountRate: number;
  label: string;
  savings: number;
}

export interface OfferInput {
  id: string;
  label: string;
  type: string;
  minQuantity: number;
  discountRate: number;
  isActive: boolean | null;
  expiresAt?: Date | null;
  productId?: string | null;
}

export interface CartItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export function calculateBestOffer(
  items: CartItem[],
  offers: OfferInput[]
): OfferResult | null {
  const now = new Date();
  const subtotal = items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const totalQty = items.reduce((s, i) => s + i.quantity, 0);

  const activeOffers = offers.filter(
    (o) => o.isActive && (!o.expiresAt || new Date(o.expiresAt) > now)
  );

  let bestSavings = 0;
  let bestResult: OfferResult | null = null;

  for (const offer of activeOffers) {
    let savings = 0;

    if (offer.productId) {
      // Product-specific: only applies to that product's items
      const productItems = items.filter((i) => i.productId === offer.productId);
      const productQty   = productItems.reduce((s, i) => s + i.quantity, 0);
      const productTotal = productItems.reduce((s, i) => s + i.quantity * i.unitPrice, 0);

      if (productQty >= offer.minQuantity) {
        savings = productTotal * offer.discountRate;
      }
    } else {
      // Global: applies to entire cart
      if (totalQty >= offer.minQuantity) {
        savings = subtotal * offer.discountRate;
      }
    }

    if (savings > bestSavings) {
      bestSavings = savings;
      bestResult = {
        discountRate: offer.discountRate,
        label: offer.label,
        savings: Math.round(savings),
      };
    }
  }

  return bestResult;
}
