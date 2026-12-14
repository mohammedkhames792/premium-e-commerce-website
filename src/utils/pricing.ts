import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  SHIPPING_METHODS,
  type PromoCode,
} from "@/constants";
import type { ActionResult, OrderTotals, ShippingMethodId } from "@/types";
import { round2 } from "./format";

interface PricedLine {
  quantity: number;
  product: { price: number; originalPrice: number };
}

export const findPromo = (code: string | null): PromoCode | undefined =>
  code ? PROMO_CODES.find((p) => p.code === code.trim().toUpperCase()) : undefined;

export const validatePromo = (code: string, itemsTotal: number): ActionResult & { promo?: PromoCode } => {
  const promo = findPromo(code);
  if (!promo) return { ok: false, message: "That promo code isn't valid." };
  if (itemsTotal < promo.minSubtotal) {
    return {
      ok: false,
      message: `${promo.code} requires a minimum spend of $${promo.minSubtotal}.`,
    };
  }
  return { ok: true, message: `${promo.code} applied — ${promo.label}.`, promo };
};

export const computeShipping = (
  method: ShippingMethodId,
  discountedItemsTotal: number,
  promo: PromoCode | undefined,
  itemCount: number,
): number => {
  if (itemCount === 0) return 0;
  if (promo?.type === "shipping") return 0;
  if (method === "standard" && discountedItemsTotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return SHIPPING_METHODS[method].price;
};

export const calculateTotals = (
  lines: PricedLine[],
  method: ShippingMethodId,
  promoCode: string | null,
): OrderTotals => {
  const itemCount = lines.reduce((n, l) => n + l.quantity, 0);
  const listSubtotal = round2(lines.reduce((s, l) => s + l.product.originalPrice * l.quantity, 0));
  const itemsTotal = round2(lines.reduce((s, l) => s + l.product.price * l.quantity, 0));
  const productDiscount = round2(listSubtotal - itemsTotal);

  let promo = findPromo(promoCode);
  if (promo && itemsTotal < promo.minSubtotal) promo = undefined;

  let promoDiscount = 0;
  if (promo?.type === "percent") promoDiscount = round2((itemsTotal * promo.value) / 100);
  if (promo?.type === "fixed") promoDiscount = Math.min(promo.value, itemsTotal);

  const discountedItems = round2(itemsTotal - promoDiscount);
  const shipping = computeShipping(method, discountedItems, promo, itemCount);
  const total = round2(discountedItems + shipping);

  return { itemCount, listSubtotal, productDiscount, promoDiscount, shipping, total };
};
