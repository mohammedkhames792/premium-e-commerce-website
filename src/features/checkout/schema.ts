import { z } from "zod";

export const DEMO_CARD = {
  name: "Demo Shopper",
  number: "4242 4242 4242 4242",
  expiry: "12/30",
  cvc: "123",
};

export const checkoutSchema = z
  .object({
    // Step 1 — customer
    fullName: z.string().trim().min(2, "Please enter your full name").max(80, "Name is too long"),
    email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
    phone: z
      .string()
      .trim()
      .min(1, "Phone number is required")
      .regex(/^\+?[\d\s().-]{7,18}$/, "Enter a valid phone number"),
    // Step 2 — address
    country: z.string().min(1, "Please select a country"),
    city: z.string().trim().min(2, "City is required").max(60),
    street: z.string().trim().min(5, "Enter your street address").max(120),
    postalCode: z
      .string()
      .trim()
      .min(1, "Postal code is required")
      .regex(/^[A-Za-z0-9][A-Za-z0-9\s-]{2,9}$/, "Enter a valid postal code"),
    instructions: z.string().max(240, "Please keep instructions under 240 characters"),
    // Step 3 — shipping
    shippingMethod: z.enum(["standard", "express"]),
    // Step 4 — payment (simulation)
    paymentMethod: z.enum(["cod", "card"]),
    cardName: z.string(),
    cardNumber: z.string(),
    cardExpiry: z.string(),
    cardCvc: z.string(),
  })
  .superRefine((v, ctx) => {
    if (v.paymentMethod !== "card") return;
    if (v.cardName.trim().length < 2) {
      ctx.addIssue({ code: "custom", path: ["cardName"], message: "Enter the name on the card" });
    }
    if (v.cardNumber.replace(/\s/g, "") !== DEMO_CARD.number.replace(/\s/g, "")) {
      ctx.addIssue({
        code: "custom",
        path: ["cardNumber"],
        message: `This is a simulation — use the demo card ${DEMO_CARD.number}`,
      });
    }
    const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v.cardExpiry);
    if (!match) {
      ctx.addIssue({ code: "custom", path: ["cardExpiry"], message: "Use MM/YY format" });
    } else {
      const expires = new Date(2000 + Number(match[2]), Number(match[1]), 0, 23, 59, 59);
      if (expires.getTime() < Date.now()) {
        ctx.addIssue({ code: "custom", path: ["cardExpiry"], message: "This card has expired" });
      }
    }
    if (!/^\d{3}$/.test(v.cardCvc)) {
      ctx.addIssue({ code: "custom", path: ["cardCvc"], message: "3-digit security code" });
    }
  });

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const defaultCheckoutValues: CheckoutValues = {
  fullName: "",
  email: "",
  phone: "",
  country: "United States",
  city: "",
  street: "",
  postalCode: "",
  instructions: "",
  shippingMethod: "standard",
  paymentMethod: "cod",
  cardName: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
};

export const STEPS = [
  { id: "customer", label: "Customer", fields: ["fullName", "email", "phone"] },
  { id: "address", label: "Address", fields: ["country", "city", "street", "postalCode", "instructions"] },
  { id: "shipping", label: "Shipping", fields: ["shippingMethod"] },
  { id: "payment", label: "Payment", fields: ["paymentMethod", "cardName", "cardNumber", "cardExpiry", "cardCvc"] },
  { id: "review", label: "Review", fields: [] },
] as const satisfies readonly { id: string; label: string; fields: readonly (keyof CheckoutValues)[] }[];
