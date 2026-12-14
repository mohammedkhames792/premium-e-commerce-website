# AtelierStore — Premium E-commerce Website

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=flat&logo=vercel)](https://رابط_اللايف_ديمو_هنا.vercel.app)
[![Repository](https://img.shields.io/badge/Repository-GitHub-181717?style=flat&logo=github)](https://github.com/mohammedkhames792/premium-ecommerce-website)
[![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=flat&logo=nextdotjs)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-Styling-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

A modern, frontend-only online shopping platform built with **Next.js (App Router)**, **TypeScript (Strict Mode)**, **Tailwind CSS**, **Zustand**, **TanStack Query**, **React Hook Form**, **Zod**, **Swiper**, **Framer Motion**, **Lucide React**, and **Sonner**.

Designed around a clean commercial storefront palette (`#FFFFFF` background, `#F8FAFC` light surface, `#111827` primary text, `#6B7280` secondary text, `#4F46E5` primary indigo, `#7C3AED` violet accents, and `#E5E7EB` borders), **AtelierStore** delivers product discovery, multi-criteria filtering, product details, cart drawer and cart page, wishlist, a 6-step simulated checkout, and local order history—persisted locally via `localStorage` with zero backend, database, authentication system, or payment gateway.

---

## Table of Contents

- [Live Demo](#live-demo)
- [Screenshots & Preview](#screenshots--preview)
- [Key Highlights & Architecture Principles](#key-highlights--architecture-principles)
- [Tech Stack](#tech-stack)
- [Features Overview](#features-overview)
- [Project Structure](#project-structure)
- [Zustand Stores & Persistence](#zustand-stores--persistence)
- [Getting Started](#getting-started)
- [Author](#author)

---

## Live Demo

- **Live Preview:** [https://رابط_اللايف_ديمو_هنا.vercel.app](https://رابط_اللايف_ديمو_هنا.vercel.app)
- **GitHub Repository:** [https://github.com/mohammedkhames792/premium-ecommerce-website](https://github.com/mohammedkhames792/premium-ecommerce-website)
- **Instant Access:** Browse products, manage your cart and wishlist, complete the simulated checkout, and review local orders immediately with no login or registration required.

---

## Screenshots & Preview

> Replace the image paths below once you add screenshots of your storefront (for example, inside `public/screenshots/`).

| Storefront & Product Carousels | Catalog Filters & Quick View |
| :---: | :---: |
| ![Storefront Home](./public/screenshots/storefront-home.png) | ![Catalog & Filters](./public/screenshots/catalog-filters.png) |

| Product Details & Reviews | Cart, 6-Step Checkout & Orders |
| :---: | :---: |
| ![Product Details](./public/screenshots/product-details.png) | ![Checkout & Orders](./public/screenshots/checkout-orders.png) |

---

## Key Highlights & Architecture Principles

- **100% Frontend & Guest-Ready Shopping:** No backend server, no API routes, no database, no login/register system, and no external payment gateway. Visitors shop directly using realistic mock data and browser persistence via `localStorage`.
- **Stock-Aware Cart & Checkout Calculations:** Validates required product variants/options and available stock limits, calculates subtotals, discounts, shipping methods, and final totals accurately, generates order IDs, clears purchased items, and records local orders.
- **Hydration-Safe State Management:** Modular Zustand stores with SSR-safe hydration guards isolate Products, Cart, Wishlist, Filters, Search, Orders, and UI Preferences without overwriting saved local data.
- **Strict TypeScript & Schema Validation:** End-to-end TypeScript models paired with `zod`, `react-hook-form`, and `swiper` for validated checkout/review flows, forms, and responsive carousels.

---

## Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | Storefront routes, product pages, cart, checkout, and order views |
| **Language** | TypeScript (Strict Mode) | Type-safe products, cart items, filters, orders, and store contracts |
| **Styling** | Tailwind CSS | Storefront design tokens, grid/list layouts, and responsive design |
| **Global State** | Zustand | Domain stores and `localStorage` persistence with hydration safety |
| **Carousels & Data** | Swiper & TanStack Query | Product/hero carousels and simulated async catalog/checkout states |
| **Forms & Validation** | React Hook Form + Zod | Multi-step checkout validation and simulated review submissions |
| **Motion, Icons & UI** | Framer Motion, Lucide React, Sonner | Smooth UI transitions, shopping icons, and toast notifications |

---

## Features Overview

### 1. Storefront Layout & Product Discovery
- **Storefront Sections:** Announcement bar, responsive navbar with brand logo, search, category navigation, cart counter badge, wishlist icon, and mobile navigation; followed by hero section, featured categories, trending/best-seller/new-arrival carousels, promotional banners, special offers, customer reviews, newsletter UI, and footer.
- **Catalog, Search & Filtering:** Product cards (images, name, price, original price, discount badge, rating/review count, availability status, quick view, add to cart/wishlist), search by product name, brand, or category with suggestions and recent searches, multi-facet filters (category, brand, price range, rating, availability, discount, color, size), sorting (`Featured`, `Newest`, `Price: Low to High`, `Price: High to Low`, `Highest Rated`, `Best Selling`), active filter chips, grid/list toggle, and pagination or load-more.
- > **Simulation Note:** All products, reviews, payment forms, and orders are **frontend simulations** using mock data and local browser storage—never enter real credit card details or treat simulated checkout/orders as real transactions or a registered customer account.

### 2. Product Details, Reviews, Cart & Wishlist
- **Product Details & Reviews:** Multi-image gallery with zoom, variant selection (color, size, quantity) with validation before adding to cart, stock status, related and recently viewed products, rating distribution, review filtering, and locally persisted simulated review submission.
- **Shopping Cart & Wishlist:** Both a slide-over **Cart Drawer** and dedicated **Cart Page** with quantity adjustments capped by stock, variant display, subtotal/discount/shipping/total math, clear/continue actions, plus a **Wishlist** to save, remove, or move items into the cart.

### 3. Six-Step Checkout Simulation & Local Order History
- **Checkout Flow:** Step 1 (Customer Information), Step 2 (Shipping Address), Step 3 (Shipping Method: Standard / Express), Step 4 (Payment Method simulation: Cash on Delivery / simulated card form), Step 5 (Order Review), and Step 6 (Order Confirmation with generated Order ID, cart cleanup, and local order save).
- **Order Management:** View recent orders, order details, dates, items, totals, payment method, and simulated statuses (`Processing`, `Confirmed`, `Shipped`, `Delivered`, `Cancelled`) scoped to the current browser's local demo session.

---

## Project Structure

```text
├── app/                  # Next.js App Router pages (home, catalog, product detail, cart, wishlist, checkout, orders)
├── components/           # Shared UI primitives, navbar, footer, carousels, drawers, modals
├── features/             # Feature modules (catalog, filters, product-details, reviews, cart, wishlist, checkout, orders)
├── hooks/                # Custom hooks (hydration guards, price/discount helpers, debounce, media queries)
├── stores/               # Zustand stores (products, cart, wishlist, filters, search, orders, ui)
├── lib/                  # Mock product/review seeds, pricing & stock calculators, storage helpers
├── services/             # Local browser simulation & persistence adapters (frontend-only)
├── types/                # Strict TypeScript interfaces for products, cart, filters, checkout, orders
├── constants/            # Routes, sort/filter options, shipping tiers, order statuses, theme tokens
└── utils/                # Pure helper functions (currency formatting, discount math, filtering, sorting)
```

---

## Zustand Stores & Persistence

| Store | Responsibilities | Persisted in `localStorage` |
| :--- | :--- | :--- |
| **Products Store** | Catalog items, stock quantities, simulated reviews, recently viewed products | Yes (Reviews & Recently Viewed) |
| **Cart Store** | Cart items, selected variants, quantities, subtotal/discount/shipping/total math | Yes |
| **Wishlist Store** | Saved wishlist items, move-to-cart actions, item count | Yes |
| **Filters & Search Stores** | Active filters, sort option, view mode (grid/list), search query, recent searches | Yes (Search History) |
| **Orders Store** | Locally placed simulated orders, order statuses, order lookup | Yes |
| **UI Preferences Store** | Drawer/modal states, newsletter UI state, display & theme preferences | Yes |

Cart items, wishlist items, orders, recently viewed products, search history, and user preferences initialize safely with hydration guards so refreshing the browser restores your session state without overwriting existing data.

---

## Getting Started

### Prerequisites
- **Node.js** (v18.18+ or v20+ recommended)
- **npm**, **pnpm**, or **yarn**

### Installation & Local Development

```bash
# 1. Clone the repository
git clone [https://github.com/mohammedkhames792/premium-ecommerce-website.git](https://github.com/mohammedkhames792/premium-ecommerce-website.git)

# 2. Navigate into the project directory
cd premium-ecommerce-website

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks & Build

```bash
# Type-check with TypeScript
npx tsc --noEmit

# Run ESLint
npm run lint

# Build for production
npm run build
```

---

## Author

**Mohamed Khamis** — Front-End Developer

[![GitHub](https://img.shields.io/badge/GitHub-Account-181717?style=flat&logo=github)](https://github.com/mohammedkhames792)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Profile-0A66C2?style=flat&logo=linkedin)](https://www.linkedin.com/in/mohamed-khamis-b50485270/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Website-0F172A?style=flat&logo=google-chrome)](https://رابط_موقعك_هنا.com)