import { useState, type FormEvent } from "react";
import { Tag, Truck, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { FREE_SHIPPING_THRESHOLD } from "@/constants";
import { useCartStore } from "@/stores/cartStore";
import type { OrderTotals } from "@/types";
import { formatCurrency, round2 } from "@/utils/format";

export function TotalsBreakdown({
  totals,
  shippingNote,
  promoCode: promoOverride,
}: {
  totals: OrderTotals;
  shippingNote?: string;
  /** Pass for historical orders; defaults to the code applied to the live cart. */
  promoCode?: string | null;
}) {
  const cartPromo = useCartStore((s) => s.promoCode);
  const promoCode = promoOverride !== undefined ? promoOverride : cartPromo;
  const savings = round2(totals.productDiscount + totals.promoDiscount);
  const row = "flex items-center justify-between text-sm";

  return (
    <dl className="space-y-2.5">
      <div className={row}>
        <dt className="text-muted">Subtotal ({totals.itemCount} {totals.itemCount === 1 ? "item" : "items"})</dt>
        <dd className="font-medium text-ink">{formatCurrency(totals.listSubtotal)}</dd>
      </div>
      {totals.productDiscount > 0 && (
        <div className={row}>
          <dt className="text-muted">Product discounts</dt>
          <dd className="font-medium text-emerald-600">−{formatCurrency(totals.productDiscount)}</dd>
        </div>
      )}
      {totals.promoDiscount > 0 && (
        <div className={row}>
          <dt className="text-muted">Promo {promoCode ? `(${promoCode})` : ""}</dt>
          <dd className="font-medium text-emerald-600">−{formatCurrency(totals.promoDiscount)}</dd>
        </div>
      )}
      <div className={row}>
        <dt className="text-muted">Shipping {shippingNote && <span className="text-xs">({shippingNote})</span>}</dt>
        <dd className="font-medium text-ink">{totals.shipping === 0 ? "Free" : formatCurrency(totals.shipping)}</dd>
      </div>
      <div className="flex items-center justify-between border-t border-line pt-3.5">
        <dt className="text-base font-bold text-ink">Total</dt>
        <dd className="text-xl font-bold text-ink">{formatCurrency(totals.total)}</dd>
      </div>
      {savings > 0 && (
        <p className="rounded-xl bg-emerald-500/10 px-3 py-2 text-center text-xs font-semibold text-emerald-600">
          You're saving {formatCurrency(savings)} on this order 🎉
        </p>
      )}
    </dl>
  );
}

export function FreeShippingProgress({ totals }: { totals: OrderTotals }) {
  const discounted = round2(totals.listSubtotal - totals.productDiscount - totals.promoDiscount);
  const remaining = round2(FREE_SHIPPING_THRESHOLD - discounted);
  const pct = Math.min(100, (discounted / FREE_SHIPPING_THRESHOLD) * 100);
  const unlocked = remaining <= 0;

  return (
    <div className="rounded-2xl bg-brand-soft p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
        <Truck className="h-4 w-4 text-brand" />
        {unlocked ? "You've unlocked free standard shipping!" : `Add ${formatCurrency(remaining)} more for free shipping`}
      </p>
      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-bg">
        <div className="h-full rounded-full bg-gradient-to-r from-brand to-accent transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function PromoCodeInput() {
  const promoCode = useCartStore((s) => s.promoCode);
  const applyPromo = useCartStore((s) => s.applyPromo);
  const removePromo = useCartStore((s) => s.removePromo);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    const result = applyPromo(code);
    if (result.ok) {
      toast.success(result.message);
      setCode("");
      setError(null);
    } else {
      setError(result.message);
    }
  };

  if (promoCode) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-dashed border-emerald-500/50 bg-emerald-500/5 px-3.5 py-2.5 text-sm">
        <span className="flex items-center gap-2 font-semibold text-emerald-600">
          <Tag className="h-4 w-4" /> {promoCode} applied
        </span>
        <button onClick={removePromo} aria-label="Remove promo code" className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink">
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="promo" className="sr-only">Promo code</label>
      <div className="flex gap-2">
        <input
          id="promo"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError(null);
          }}
          placeholder="Promo code (try WELCOME10)"
          className="h-11 min-w-0 flex-1 rounded-full border border-line bg-card px-4 text-sm text-ink uppercase outline-none placeholder:text-muted placeholder:normal-case focus:border-brand focus:ring-4 focus:ring-brand/10"
        />
        <Button type="submit" variant="outline" size="md">Apply</Button>
      </div>
      {error && <p className="mt-1.5 px-2 text-xs font-medium text-rose-600">{error}</p>}
    </form>
  );
}
