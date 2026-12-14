import type { Review } from "@/types";
import { PRODUCTS } from "./products";

const NAMES = [
  "Amelia R.", "Daniel K.", "Sofia M.", "Liam T.", "Noor A.", "Hannah B.", "Omar S.", "Chloe W.",
  "Mateo G.", "Priya N.", "Lucas D.", "Yara H.", "Ethan P.", "Mia L.", "Jonas F.", "Layla Q.",
];

const TEMPLATES: Record<number, { title: string; comment: string }[]> = {
  5: [
    { title: "Exceeded expectations", comment: "Honestly better than the photos. The quality feels premium and it arrived beautifully packed. I've already recommended it to friends." },
    { title: "Absolutely love it", comment: "I've used it every day since it arrived. Great attention to detail and it feels like it will last for years." },
    { title: "Worth every penny", comment: "Wasn't sure at first, but it's now one of my favourite purchases this year. Fast delivery too." },
    { title: "Five stars, no notes", comment: "Exactly as described, fits perfectly into my routine and looks fantastic. Will buy again." },
  ],
  4: [
    { title: "Really solid", comment: "Great quality for the price. Only small gripe is the packaging could be more compact, but the product itself is excellent." },
    { title: "Very happy overall", comment: "Looks and feels great. It took a day or two to get used to, but now I wouldn't go back." },
    { title: "Good buy", comment: "Does exactly what it promises. A touch pricey but you can feel the difference in quality." },
  ],
  3: [
    { title: "Decent, not perfect", comment: "It's good, but I expected a little more at this price point. Still, I'd consider it a fair purchase." },
  ],
  2: [
    { title: "Not quite for me", comment: "Quality is fine but the fit/finish didn't match what I was hoping for. Support was helpful though." },
  ],
};

const hash = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const BASE_DATE = new Date("2026-05-10T12:00:00Z").getTime();

const pickRating = (avg: number, rand: () => number): number => {
  const r = rand();
  const high = Math.min(0.9, Math.max(0.35, (avg - 3.5) / 1.6));
  if (r < high) return 5;
  if (r < high + (1 - high) * 0.6) return 4;
  if (r < high + (1 - high) * 0.85) return 3;
  return 2;
};

const buildReviews = (productId: string, avg: number): Review[] => {
  const rand = mulberry32(hash(productId));
  const count = 9 + Math.floor(rand() * 4);
  return Array.from({ length: count }, (_, i) => {
    const rating = pickRating(avg, rand);
    const pool = TEMPLATES[rating];
    const tpl = pool[Math.floor(rand() * pool.length)];
    return {
      id: `${productId}-r${i}`,
      productId,
      author: NAMES[Math.floor(rand() * NAMES.length)],
      rating,
      title: tpl.title,
      comment: tpl.comment,
      date: new Date(BASE_DATE - Math.floor(rand() * 220) * 86400000).toISOString(),
      verified: rand() > 0.15,
    };
  }).sort((a, b) => +new Date(b.date) - +new Date(a.date));
};

export const MOCK_REVIEWS: Record<string, Review[]> = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, buildReviews(p.id, p.rating)]),
);

export const FEATURED_TESTIMONIALS = [
  {
    id: "t1",
    author: "Amelia R.",
    location: "Austin, TX",
    rating: 5,
    quote: "The Halo Pro headphones are unreal. Packaging, delivery speed and product quality all felt like a luxury brand — at a fraction of the price.",
    product: "Halo Pro ANC Headphones",
  },
  {
    id: "t2",
    author: "Daniel K.",
    location: "Toronto, CA",
    rating: 5,
    quote: "I order from Velora every season. The sizing is spot-on and the Court Classics are the most comfortable sneakers I own.",
    product: "Court Classic Low",
  },
  {
    id: "t3",
    author: "Sofia M.",
    location: "Madrid, ES",
    rating: 5,
    quote: "Their skincare is the real deal. My skin has never looked better, and the checkout was ridiculously smooth.",
    product: "Hydra Barrier Repair Cream",
  },
  {
    id: "t4",
    author: "Omar S.",
    location: "Dubai, AE",
    rating: 4,
    quote: "Beautiful home pieces. The Terra vase is even better in person. Shipping was fast and the packaging was thoughtful.",
    product: "Terra Ceramic Vase",
  },
];
