export type CategoryId =
  | "fashion"
  | "footwear"
  | "electronics"
  | "accessories"
  | "home"
  | "beauty";

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  image: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  description: string;
  highlights: string[];
  price: number;
  originalPrice: number;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  soldCount: number;
  colors: ProductColor[];
  sizes: string[];
  featured: boolean;
  bestSeller: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  isLocal?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  color: string;
  size: string | null;
  quantity: number;
}

export interface CartLine extends CartItem {
  product: Product;
}

export type SortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "best-selling";

export type ViewMode = "grid" | "list";

export type ShippingMethodId = "standard" | "express";
export type PaymentMethodId = "cod" | "card";

export type OrderStatus =
  | "processing"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderTotals {
  itemCount: number;
  listSubtotal: number;
  productDiscount: number;
  promoDiscount: number;
  shipping: number;
  total: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  originalPrice: number;
  quantity: number;
  color: string;
  size: string | null;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  customer: { fullName: string; email: string; phone: string };
  address: {
    country: string;
    city: string;
    street: string;
    postalCode: string;
    instructions: string;
  };
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethodId;
  promoCode: string | null;
  totals: OrderTotals;
}

export interface ActionResult {
  ok: boolean;
  message: string;
}

export interface FilterValues {
  query: string;
  categories: CategoryId[];
  brands: string[];
  priceRange: [number, number];
  minRating: number;
  inStockOnly: boolean;
  minDiscount: number;
  colors: string[];
  sizes: string[];
}
