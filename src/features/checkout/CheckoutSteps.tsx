import type { ReactNode } from "react";
import { useFormContext } from "react-hook-form";
import { Banknote, CreditCard, Info, Pencil, Rocket, Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { COUNTRIES, PAYMENT_METHODS, SHIPPING_METHODS } from "@/constants";
import type { CartLine, OrderTotals, PaymentMethodId, ShippingMethodId } from "@/types";
import { cn } from "@/utils/cn";
import { formatCurrency, round2 } from "@/utils/format";
import { Field, inputClass } from "./Field";
import { DEMO_CARD, type CheckoutValues } from "./schema";

export function StepCard({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
      <p className="mt-1 mb-6 text-sm text-muted">{description}</p>
      {children}
    </div>
  );
}

export function CustomerStep() {
  return (
    <StepCard title="Customer information" description="No account needed — just tell us who's ordering.">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="fullName" label="Full name" placeholder="Jane Cooper" autoComplete="name" className="sm:col-span-2" />
        <Field name="email" label="Email" type="email" placeholder="jane@example.com" autoComplete="email" />
        <Field name="phone" label="Phone number" type="tel" placeholder="+1 555 123 4567" autoComplete="tel" />
      </div>
    </StepCard>
  );
}

export function AddressStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutValues>();

  return (
    <StepCard title="Shipping address" description="Where should we send your order?">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="co-country" className="mb-1.5 block text-sm font-semibold text-ink">Country</label>
          <select id="co-country" {...register("country")} aria-invalid={Boolean(errors.country)} className={cn(inputClass, "cursor-pointer")} autoComplete="country-name">
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.country && <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">{errors.country.message}</p>}
        </div>
        <Field name="city" label="City" placeholder="Brooklyn" autoComplete="address-level2" />
        <Field name="postalCode" label="Postal code" placeholder="11201" autoComplete="postal-code" />
        <Field name="street" label="Street address" placeholder="123 Main Street, Apt 4B" autoComplete="street-address" className="sm:col-span-2" />
        <div className="sm:col-span-2">
          <label htmlFor="co-instructions" className="mb-1.5 block text-sm font-semibold text-ink">
            Delivery instructions <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="co-instructions"
            rows={3}
            placeholder="Gate code, preferred delivery time, leave with neighbour…"
            {...register("instructions")}
            aria-invalid={Boolean(errors.instructions)}
            className={cn(inputClass, "h-auto py-3")}
          />
          {errors.instructions && <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">{errors.instructions.message}</p>}
        </div>
      </div>
    </StepCard>
  );
}

function OptionCard({
  checked,
  icon: Icon,
  title,
  description,
  trailing,
  children,
  inputProps,
}: {
  checked: boolean;
  icon: typeof Truck;
  title: string;
  description: string;
  trailing?: ReactNode;
  children?: ReactNode;
  inputProps: React.InputHTMLAttributes<HTMLInputElement>;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border-2 p-4 transition sm:p-5",
        checked ? "border-brand bg-brand-soft/50" : "border-line hover:border-ink/30",
      )}
    >
      <label className="flex cursor-pointer items-center gap-4">
        <input type="radio" className="h-5 w-5 shrink-0 cursor-pointer" {...inputProps} />
        <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", checked ? "bg-brand text-white" : "bg-surface text-ink")}>
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-ink">{title}</p>
          <p className="text-xs text-muted">{description}</p>
        </div>
        {trailing}
      </label>
      {children}
    </div>
  );
}

export function ShippingStep({ itemsTotal }: { itemsTotal: number }) {
  const { register, watch } = useFormContext<CheckoutValues>();
  const selected = watch("shippingMethod");

  return (
    <StepCard title="Shipping method" description="Choose how fast you'd like to receive your order.">
      <div className="space-y-3">
        {(Object.values(SHIPPING_METHODS)).map((m) => {
          const free = m.id === "standard" && itemsTotal >= 100;
          return (
            <OptionCard
              key={m.id}
              checked={selected === m.id}
              icon={m.id === "express" ? Rocket : Truck}
              title={m.label}
              description={`${m.eta} · ${m.description}`}
              trailing={<span className="text-sm font-bold text-ink">{free ? "Free" : formatCurrency(m.price)}</span>}
              inputProps={{ value: m.id, ...register("shippingMethod") }}
            />
          );
        })}
      </div>
    </StepCard>
  );
}

const formatCardNumber = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
const formatExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

export function PaymentStep() {
  const { register, watch, setValue, getValues } = useFormContext<CheckoutValues>();
  const method = watch("paymentMethod");

  const fillDemo = () => {
    const opts = { shouldValidate: true, shouldDirty: true };
    setValue("cardName", getValues("fullName") || DEMO_CARD.name, opts);
    setValue("cardNumber", DEMO_CARD.number, opts);
    setValue("cardExpiry", DEMO_CARD.expiry, opts);
    setValue("cardCvc", DEMO_CARD.cvc, opts);
  };

  const icons: Record<PaymentMethodId, typeof Banknote> = { cod: Banknote, card: CreditCard };

  return (
    <StepCard title="Payment method" description="This is a simulation — no payment is ever processed.">
      <div className="space-y-3">
        {(Object.values(PAYMENT_METHODS)).map((m) => (
          <OptionCard
            key={m.id}
            checked={method === m.id}
            icon={icons[m.id]}
            title={m.label}
            description={m.description}
            inputProps={{ value: m.id, ...register("paymentMethod") }}
          >
            {m.id === "card" && method === "card" && (
              <div className="mt-5 space-y-4 border-t border-line pt-5">
                <div className="flex items-start gap-3 rounded-xl bg-amber-500/10 p-3.5 text-xs text-amber-700 dark:text-amber-300">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  <p>
                    <strong>Simulation only.</strong> Never enter a real card number. Card details are validated locally,
                    are never stored or sent anywhere, and only the demo card <strong>{DEMO_CARD.number}</strong> is accepted.
                  </p>
                </div>
                <Button type="button" variant="soft" size="sm" onClick={fillDemo}>Fill demo card</Button>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field name="cardName" label="Name on card" placeholder="Jane Cooper" autoComplete="off" className="sm:col-span-2" />
                  <Field
                    name="cardNumber"
                    label="Card number (demo)"
                    placeholder="4242 4242 4242 4242"
                    inputMode="numeric"
                    autoComplete="off"
                    className="sm:col-span-2"
                    options={{ onChange: (e) => { e.target.value = formatCardNumber(e.target.value); } }}
                  />
                  <Field
                    name="cardExpiry"
                    label="Expiry"
                    placeholder="MM/YY"
                    inputMode="numeric"
                    autoComplete="off"
                    options={{ onChange: (e) => { e.target.value = formatExpiry(e.target.value); } }}
                  />
                  <Field
                    name="cardCvc"
                    label="CVC"
                    placeholder="123"
                    inputMode="numeric"
                    maxLength={3}
                    autoComplete="off"
                    options={{ onChange: (e) => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 3); } }}
                  />
                </div>
              </div>
            )}
          </OptionCard>
        ))}
      </div>
    </StepCard>
  );
}

export function ReviewStep({
  lines,
  totals,
  onEdit,
}: {
  lines: CartLine[];
  totals: OrderTotals;
  onEdit: (step: number) => void;
}) {
  const { getValues } = useFormContext<CheckoutValues>();
  const v = getValues();

  const Block = ({ title, step, children }: { title: string; step: number; children: ReactNode }) => (
    <div className="rounded-2xl border border-line p-4 sm:p-5">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-bold text-ink">{title}</h3>
        <button type="button" onClick={() => onEdit(step)} className="flex cursor-pointer items-center gap-1 text-xs font-semibold text-brand hover:underline">
          <Pencil className="h-3.5 w-3.5" /> Edit
        </button>
      </div>
      <div className="text-sm leading-relaxed text-muted">{children}</div>
    </div>
  );

  const shipping = SHIPPING_METHODS[v.shippingMethod as ShippingMethodId];

  return (
    <StepCard title="Review your order" description="Double-check everything before placing your order.">
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Block title="Customer" step={0}>
            <p className="font-medium text-ink">{v.fullName}</p>
            <p>{v.email}</p>
            <p>{v.phone}</p>
          </Block>
          <Block title="Shipping address" step={1}>
            <p className="font-medium text-ink">{v.street}</p>
            <p>{v.city}, {v.postalCode}</p>
            <p>{v.country}</p>
            {v.instructions && <p className="mt-1 italic">“{v.instructions}”</p>}
          </Block>
          <Block title="Shipping method" step={2}>
            <p className="font-medium text-ink">{shipping.label}</p>
            <p>{shipping.eta} · {totals.shipping === 0 ? "Free" : formatCurrency(totals.shipping)}</p>
          </Block>
          <Block title="Payment" step={3}>
            <p className="font-medium text-ink">{PAYMENT_METHODS[v.paymentMethod as PaymentMethodId].label}</p>
            <p>{v.paymentMethod === "card" ? "Demo card — nothing is charged or stored" : "Pay when your order arrives"}</p>
          </Block>
        </div>

        <div className="rounded-2xl border border-line p-4 sm:p-5">
          <h3 className="mb-3 text-sm font-bold text-ink">Items ({totals.itemCount})</h3>
          <ul className="divide-y divide-line">
            {lines.map((l) => (
              <li key={l.key} className="flex items-center gap-4 py-3">
                <img src={l.product.images[0]} alt="" className="h-16 w-14 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{l.product.name}</p>
                  <p className="text-xs text-muted">{[l.color, l.size].filter(Boolean).join(" · ")} · Qty {l.quantity}</p>
                </div>
                <p className="text-sm font-bold text-ink">{formatCurrency(round2(l.product.price * l.quantity))}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </StepCard>
  );
}
