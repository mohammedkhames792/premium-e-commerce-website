import { MOCK_REVIEWS } from "@/data/reviews";
import type { PaymentMethodId, Review } from "@/types";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Simulated network call: fetches seeded mock reviews. */
export async function fetchProductReviews(productId: string): Promise<Review[]> {
  await wait(350);
  return MOCK_REVIEWS[productId] ?? [];
}

/** Simulated newsletter signup. */
export async function subscribeToNewsletter(email: string): Promise<{ email: string }> {
  await wait(700);
  return { email };
}

/** Simulated payment processing. No real payment is ever performed. */
export async function simulatePayment(method: PaymentMethodId): Promise<{ reference: string }> {
  await wait(method === "card" ? 1500 : 900);
  return { reference: `SIM-${Math.random().toString(36).slice(2, 10).toUpperCase()}` };
}
