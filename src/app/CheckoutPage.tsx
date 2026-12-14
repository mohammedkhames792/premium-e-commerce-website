import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FormProvider, useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Lock, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button, buttonStyles } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { CheckoutStepper } from "@/features/checkout/CheckoutStepper";
import { AddressStep, CustomerStep, PaymentStep, ReviewStep, ShippingStep } from "@/features/checkout/CheckoutSteps";
import { CheckoutSummary } from "@/features/checkout/CheckoutSummary";
import { STEPS, checkoutSchema, defaultCheckoutValues, type CheckoutValues } from "@/features/checkout/schema";
import { useCartLines, useCartTotals } from "@/hooks/useCart";
import { simulatePayment } from "@/services/shopService";
import { useCartStore } from "@/stores/cartStore";
import { useOrdersStore } from "@/stores/ordersStore";
import { useProductsStore } from "@/stores/productsStore";
import type { CartLine, Order, OrderTotals } from "@/types";
import { generateOrderId, round2 } from "@/utils/format";

interface PlaceOrderInput {
  values: CheckoutValues;
  lines: CartLine[];
  totals: OrderTotals;
  promoCode: string | null;
}

const LAST_STEP = STEPS.length - 1;

export default function CheckoutPage() {
  const navigate = useNavigate();
  const lines = useCartLines();
  const promoCode = useCartStore((s) => s.promoCode);
  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState(false);

  const methods = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: defaultCheckoutValues,
    mode: "onTouched",
  });
  const shippingMethod = methods.watch("shippingMethod");
  const totals = useCartTotals(shippingMethod);

  const placeOrder = useMutation({
    mutationFn: async ({ values }: PlaceOrderInput) => {
      // Re-validate stock right before "payment" in case it changed.
      const { getStock } = useProductsStore.getState();
      const short = lines.find((l) => getStock(l.productId) < l.quantity);
      if (short) throw new Error(`${short.product.name} no longer has enough stock.`);
      return simulatePayment(values.paymentMethod);
    },
    onSuccess: (_payment, { values, lines: orderLines, totals: orderTotals, promoCode: code }) => {
      const order: Order = {
        id: generateOrderId(),
        createdAt: new Date().toISOString(),
        status: "processing",
        items: orderLines.map((l) => ({
          productId: l.productId,
          name: l.product.name,
          brand: l.product.brand,
          image: l.product.images[0],
          price: l.product.price,
          originalPrice: l.product.originalPrice,
          quantity: l.quantity,
          color: l.color,
          size: l.size,
        })),
        customer: { fullName: values.fullName.trim(), email: values.email.trim(), phone: values.phone.trim() },
        address: {
          country: values.country,
          city: values.city.trim(),
          street: values.street.trim(),
          postalCode: values.postalCode.trim(),
          instructions: values.instructions.trim(),
        },
        shippingMethod: values.shippingMethod,
        paymentMethod: values.paymentMethod,
        promoCode: code,
        totals: {
          ...orderTotals,
          total: round2(orderTotals.total),
        },
      };
      // Card fields are intentionally never copied into the saved order.
      setPlaced(true);
      useOrdersStore.getState().addOrder(order);
      useProductsStore.getState().recordPurchase(orderLines.map((l) => ({ productId: l.productId, quantity: l.quantity })));
      useCartStore.getState().clear();
      toast.success("Order placed!", { description: `Order ${order.id}` });
      navigate(`/order-confirmation/${order.id}`, { replace: true });
    },
    onError: (error: Error) => toast.error(error.message || "We couldn't place your order. Please try again."),
  });

  if (placed) return null;

  if (lines.length === 0) {
    return (
      <div className="container-x py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Nothing to check out"
          description="Your cart is empty. Add some products before heading to checkout."
          action={<Link to="/shop" className={buttonStyles({ size: "lg" })}>Continue shopping</Link>}
        />
      </div>
    );
  }

  const goTo = (next: number) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const next = async () => {
    const fields = STEPS[step].fields as readonly (keyof CheckoutValues)[];
    const valid = fields.length === 0 ? true : await methods.trigger([...fields]);
    if (valid) goTo(step + 1);
    else toast.error("Please fix the highlighted fields to continue.");
  };

  const onInvalid = (errors: FieldErrors<CheckoutValues>) => {
    const firstBad = STEPS.findIndex((s) => (s.fields as readonly string[]).some((f) => f in errors));
    if (firstBad >= 0) goTo(firstBad);
    toast.error("Some details need your attention.");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (step < LAST_STEP) {
      void next();
      return;
    }
    void methods.handleSubmit(
      (values) => placeOrder.mutate({ values, lines, totals, promoCode }),
      onInvalid,
    )();
  };

  return (
    <div className="container-x py-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
      <div className="mt-4 mb-8 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Checkout</h1>
        <p className="flex items-center gap-2 text-sm text-muted">
          <Lock className="h-4 w-4 text-emerald-600" /> Simulated checkout — no real payment
        </p>
      </div>

      <div className="mb-10">
        <CheckoutStepper current={step} onSelect={goTo} />
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
        <FormProvider {...methods}>
          <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-card p-5 sm:p-8">
            {step === 0 && <CustomerStep />}
            {step === 1 && <AddressStep />}
            {step === 2 && <ShippingStep itemsTotal={round2(totals.listSubtotal - totals.productDiscount - totals.promoDiscount)} />}
            {step === 3 && <PaymentStep />}
            {step === 4 && <ReviewStep lines={lines} totals={totals} onEdit={goTo} />}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
              {step === 0 ? (
                <Link to="/cart" className={buttonStyles({ variant: "ghost" })}>
                  <ArrowLeft className="h-4 w-4" /> Back to cart
                </Link>
              ) : (
                <Button type="button" variant="ghost" onClick={() => goTo(step - 1)} disabled={placeOrder.isPending}>
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
              )}
              {step < LAST_STEP ? (
                <Button type="submit" size="lg">
                  Continue <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit" size="lg" loading={placeOrder.isPending}>
                  <Lock className="h-4 w-4" /> {placeOrder.isPending ? "Processing…" : `Place order · $${totals.total.toFixed(2)}`}
                </Button>
              )}
            </div>
          </form>
        </FormProvider>

        <CheckoutSummary lines={lines} totals={totals} />
      </div>
    </div>
  );
}
