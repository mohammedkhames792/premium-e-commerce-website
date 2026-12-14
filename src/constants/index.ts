import type {
  Category,
  FilterValues,
  OrderStatus,
  PaymentMethodId,
  ShippingMethodId,
  SortOption,
} from "@/types";

export const STORE_NAME = "Velora";

export const STORAGE_KEYS = {
  cart: "velora:cart:v1",
  wishlist: "velora:wishlist:v1",
  orders: "velora:orders:v1",
  products: "velora:products:v1",
  search: "velora:search:v1",
  ui: "velora:ui:v1",
} as const;

export const FREE_SHIPPING_THRESHOLD = 100;
export const PAGE_SIZE = 12;
export const MAX_RECENT_SEARCHES = 6;
export const MAX_RECENTLY_VIEWED = 10;
export const PRICE_BOUNDS: [number, number] = [0, 400];

export const DEFAULT_FILTERS: FilterValues = {
  query: "",
  categories: [],
  brands: [],
  priceRange: PRICE_BOUNDS,
  minRating: 0,
  inStockOnly: false,
  minDiscount: 0,
  colors: [],
  sizes: [],
};

export const CATEGORIES: Category[] = [
  {
    id: "fashion",
    name: "Fashion",
    tagline: "Layers & essentials",
    image:
      "https://images.pexels.com/photos/4584644/pexels-photo-4584644.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    id: "footwear",
    name: "Footwear",
    tagline: "Sneakers & trainers",
    image:
      "https://images.pexels.com/photos/19869760/pexels-photo-19869760.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    id: "electronics",
    name: "Electronics",
    tagline: "Audio & wearables",
    image:
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    id: "accessories",
    name: "Accessories",
    tagline: "Bags & timepieces",
    image:
      "https://images.pexels.com/photos/27046143/pexels-photo-27046143.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    id: "home",
    name: "Home & Living",
    tagline: "Calm, considered spaces",
    image:
      "https://images.pexels.com/photos/20557234/pexels-photo-20557234.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    id: "beauty",
    name: "Beauty",
    tagline: "Skincare rituals",
    image:
      "https://images.pexels.com/photos/39392892/pexels-photo-39392892.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
];

export const NAV_LINKS: { label: string; to: string }[] = [
  { label: "Shop all", to: "/shop" },
  ...CATEGORIES.map((c) => ({
    label: c.name,
    to: `/shop?category=${c.id}`,
  })),
  { label: "Sale", to: "/shop?sale=1" },
];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "best-selling", label: "Best Selling" },
];

export const DISCOUNT_OPTIONS = [
  { value: 0, label: "Any" },
  { value: 1, label: "On sale" },
  { value: 20, label: "20% or more" },
  { value: 30, label: "30% or more" },
];

export const SHIPPING_METHODS: Record<
  ShippingMethodId,
  { id: ShippingMethodId; label: string; eta: string; price: number; description: string }
> = {
  standard: {
    id: "standard",
    label: "Standard Shipping",
    eta: "4–6 business days",
    price: 7.99,
    description: `Free on orders over $${FREE_SHIPPING_THRESHOLD}`,
  },
  express: {
    id: "express",
    label: "Express Shipping",
    eta: "1–2 business days",
    price: 14.99,
    description: "Priority handling and tracked delivery",
  },
};

export const PAYMENT_METHODS: Record<
  PaymentMethodId,
  { id: PaymentMethodId; label: string; description: string }
> = {
  cod: {
    id: "cod",
    label: "Cash on Delivery",
    description: "Pay in cash when your order arrives.",
  },
  card: {
    id: "card",
    label: "Credit Card (Simulation)",
    description: "A demo card form — no real payment is processed.",
  },
};

export interface PromoCode {
  code: string;
  label: string;
  type: "percent" | "fixed" | "shipping";
  value: number;
  minSubtotal: number;
}

export const PROMO_CODES: PromoCode[] = [
  { code: "WELCOME10", label: "10% off your order", type: "percent", value: 10, minSubtotal: 0 },
  { code: "SAVE20", label: "$20 off orders over $150", type: "fixed", value: 20, minSubtotal: 150 },
  { code: "FREESHIP", label: "Free shipping", type: "shipping", value: 0, minSubtotal: 0 },
];

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; className: string }
> = {
  processing: { label: "Processing", className: "bg-amber-500/10 text-amber-600 ring-amber-500/20" },
  confirmed: { label: "Confirmed", className: "bg-sky-500/10 text-sky-600 ring-sky-500/20" },
  shipped: { label: "Shipped", className: "bg-violet-500/10 text-violet-600 ring-violet-500/20" },
  delivered: { label: "Delivered", className: "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20" },
  cancelled: { label: "Cancelled", className: "bg-rose-500/10 text-rose-600 ring-rose-500/20" },
};

export const ORDER_FLOW: OrderStatus[] = ["processing", "confirmed", "shipped", "delivered"];

export const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Australia",
  "Japan",
  "United Arab Emirates",
  "Saudi Arabia",
  "Egypt",
  "India",
  "Brazil",
];

export const SHOE_SIZES = ["US 6", "US 7", "US 8", "US 9", "US 10", "US 11"];
export const APPAREL_SIZES = ["XS", "S", "M", "L", "XL"];
export const ALL_SIZES = [...APPAREL_SIZES, ...SHOE_SIZES];

export const TRENDING_SEARCHES = ["Headphones", "Hoodie", "Sneakers", "Serum", "Watch"];

export const INFO_PAGES: Record<string, { title: string; body: string[] }> = {
  about: {
    title: "About Velora",
    body: [
      "Velora is a demo storefront built to showcase a premium shopping experience. Every product, review and order you see lives entirely in your browser.",
      "We believe in considered design, honest pricing and a checkout that never gets in the way. Nothing here is real inventory — but we hope the experience feels like it could be.",
    ],
  },
  shipping: {
    title: "Shipping & Delivery",
    body: [
      "Standard shipping takes 4–6 business days and is free on orders over $100. Express shipping arrives in 1–2 business days for a flat $14.99.",
      "This is a simulated store: no parcels will actually ship. Order statuses progress automatically so you can preview the full journey.",
    ],
  },
  returns: {
    title: "Returns & Exchanges",
    body: [
      "Our (fictional) policy allows returns within 30 days of delivery for any unworn, unused item in original packaging.",
      "Because this is a demo, no returns can actually be processed — but you can cancel eligible orders from your order history.",
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    body: [
      "Do I need an account? No. Velora never asks you to sign in. Your cart, wishlist and orders are saved in this browser using localStorage.",
      "Is my payment real? No. Checkout is a simulation. Use the demo card shown at checkout or choose Cash on Delivery. Never enter a real card number.",
      "Try the promo codes WELCOME10, SAVE20 (orders over $150) or FREESHIP in your cart.",
    ],
  },
  contact: {
    title: "Contact Us",
    body: [
      "This is a frontend-only demo, so there is no live support team. In a real store you would find chat, email and phone options here.",
      "Reach us (in spirit) at hello@velora.example.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "Velora does not collect, transmit or sell any personal data. All information you enter is stored locally in your browser and can be removed by clearing your site data.",
    ],
  },
  terms: {
    title: "Terms of Service",
    body: [
      "Velora is a demonstration project. Products, prices, reviews and orders are fictional and no real transactions take place.",
    ],
  },
};
