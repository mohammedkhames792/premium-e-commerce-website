import { APPAREL_SIZES, SHOE_SIZES } from "@/constants";
import type { CategoryId, Product, ProductColor } from "@/types";

const px = (file: string): string => {
  const [id, ext = "jpeg"] = file.split(".");
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1000`;
};

const POOLS = {
  shoes: ["19869760", "11292946", "1464625", "1461048", "27008326", "27008322", "20298290.png"],
  audio: ["3394650", "3394648", "3394653", "3394651", "3756912", "3756945", "3394657", "31799256"],
  apparel: ["4584644", "8217415", "8206502", "13709821", "17034908", "37712013", "29774537", "2081435", "6625913"],
  bags: ["4276653", "27046143", "26736142", "26736144", "27046147", "27565820", "19869754"],
  home: ["20557088", "20557234", "32901051", "20573189", "29904622", "39340297"],
  beauty: ["38822007", "39392892", "39281910", "24602077", "20382236", "39512971", "36339062", "39281916"],
  watches: ["12564670", "11677077", "31541678", "28977357", "8839887", "14312717", "12880803"],
} as const;

type PoolName = keyof typeof POOLS;

const imgs = (pool: PoolName, start: number, count = 3): string[] =>
  Array.from({ length: count }, (_, i) => px(POOLS[pool][(start + i) % POOLS[pool].length]));

const C: Record<string, ProductColor> = {
  black: { name: "Black", hex: "#111827" },
  white: { name: "White", hex: "#F3F4F6" },
  ivory: { name: "Ivory", hex: "#F5EFE0" },
  charcoal: { name: "Charcoal", hex: "#374151" },
  navy: { name: "Navy", hex: "#1E3A8A" },
  sky: { name: "Sky", hex: "#7DB7F0" },
  sand: { name: "Sand", hex: "#D6C3A3" },
  olive: { name: "Olive", hex: "#6B7B47" },
  rose: { name: "Rose", hex: "#F0A5B8" },
  red: { name: "Crimson", hex: "#B91C1C" },
  tan: { name: "Tan", hex: "#B7824B" },
  silver: { name: "Silver", hex: "#C0C4CC" },
  gold: { name: "Gold", hex: "#C9A24B" },
  yellow: { name: "Sunshine", hex: "#F4C542" },
  terracotta: { name: "Terracotta", hex: "#C0694B" },
  sage: { name: "Sage", hex: "#9CAF88" },
  violet: { name: "Violet", hex: "#7C3AED" },
};

interface Seed {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  pool: PoolName;
  start: number;
  price: number;
  was: number;
  rating: number;
  reviews: number;
  stock: number;
  sold: number;
  colors: ProductColor[];
  sizes?: string[];
  featured?: boolean;
  best?: boolean;
  date: string;
  desc: string;
  highlights: string[];
}

const seeds: Seed[] = [
  // ───────── Fashion ─────────
  {
    id: "everyday-hoodie", name: "Everyday Heavyweight Hoodie", brand: "Northfield", category: "fashion",
    pool: "apparel", start: 0, price: 68, was: 85, rating: 4.7, reviews: 1284, stock: 34, sold: 2410,
    colors: [C.sky, C.ivory, C.charcoal], sizes: APPAREL_SIZES, featured: true, best: true, date: "2026-03-18",
    desc: "A 450gsm brushed-back fleece hoodie with a roomy double-lined hood and a relaxed drop-shoulder fit. Garment-washed for that lived-in softness from day one.",
    highlights: ["450gsm organic cotton fleece", "Double-lined hood, ribbed cuffs", "Garment washed, pre-shrunk", "Unisex relaxed fit"],
  },
  {
    id: "cloud-pullover", name: "Cloud Fleece Pullover", brand: "Oslo & Wren", category: "fashion",
    pool: "apparel", start: 1, price: 92, was: 92, rating: 4.6, reviews: 642, stock: 21, sold: 980,
    colors: [C.white, C.sand, C.black], sizes: APPAREL_SIZES, featured: true, date: "2026-04-22",
    desc: "Featherweight recycled fleece with a funnel neck and a quarter zip. Warm without the bulk — ideal for layering from morning walks to evening plans.",
    highlights: ["100% recycled polyester fleece", "Quarter-zip funnel neck", "Two zip hand pockets", "Machine washable"],
  },
  {
    id: "studio-bomber", name: "Studio Quilted Jacket", brand: "Maison Kade", category: "fashion",
    pool: "apparel", start: 6, price: 148, was: 210, rating: 4.8, reviews: 418, stock: 12, sold: 702,
    colors: [C.black, C.olive, C.navy], sizes: APPAREL_SIZES, featured: true, best: true, date: "2026-02-10",
    desc: "A sleek diamond-quilted jacket with recycled down-alternative fill and a water-repellent finish. Clean lines, tailored shoulders, and a hidden snap placket.",
    highlights: ["Water-repellent shell", "Recycled thermal fill", "Hidden snap placket", "Zip-secure inner pocket"],
  },
  {
    id: "heritage-overshirt", name: "Heritage Plaid Overshirt", brand: "Northfield", category: "fashion",
    pool: "apparel", start: 4, price: 79, was: 99, rating: 4.5, reviews: 356, stock: 5, sold: 540,
    colors: [C.red, C.navy], sizes: APPAREL_SIZES, date: "2026-01-29",
    desc: "A heavyweight brushed-flannel overshirt woven in a classic plaid. Worn open as a light jacket or buttoned as a shirt, it gets better with every wash.",
    highlights: ["Brushed Portuguese flannel", "Chest and hand pockets", "Corozo nut buttons", "Regular fit"],
  },
  {
    id: "essential-zip", name: "Essential Zip Jacket", brand: "Oslo & Wren", category: "fashion",
    pool: "apparel", start: 3, price: 84, was: 120, rating: 4.4, reviews: 289, stock: 27, sold: 455,
    colors: [C.black, C.charcoal], sizes: APPAREL_SIZES, best: true, date: "2026-04-02",
    desc: "A minimalist full-zip jacket in a smooth stretch fabric. Packable, wrinkle-resistant and endlessly versatile for travel days or city commutes.",
    highlights: ["4-way stretch fabric", "Wrinkle-resistant", "YKK® zippers", "Packable into its own pocket"],
  },
  {
    id: "sunny-hoodie", name: "Sunny Day Pullover Hoodie", brand: "Northfield", category: "fashion",
    pool: "apparel", start: 7, price: 64, was: 80, rating: 4.6, reviews: 211, stock: 0, sold: 633,
    colors: [C.yellow, C.sky, C.rose], sizes: APPAREL_SIZES, date: "2026-05-06",
    desc: "A bright, mid-weight pullover hoodie in sun-faded shades. Soft French terry on the inside, an easy fit on the outside.",
    highlights: ["French terry cotton blend", "Kangaroo pocket", "Pre-washed colors", "Relaxed unisex fit"],
  },

  // ───────── Footwear ─────────
  {
    id: "aero-runner", name: "Aero Runner 2", brand: "Stride Lab", category: "footwear",
    pool: "shoes", start: 0, price: 129, was: 159, rating: 4.7, reviews: 2104, stock: 48, sold: 3920,
    colors: [C.white, C.black, C.sky], sizes: SHOE_SIZES, featured: true, best: true, date: "2026-03-12",
    desc: "A daily trainer with a responsive foam midsole and an engineered breathable upper. Light enough for tempo days, cushioned enough for long miles.",
    highlights: ["Responsive dual-density foam", "Engineered mesh upper", "Rubber outsole with flex grooves", "8mm heel-to-toe drop"],
  },
  {
    id: "court-classic", name: "Court Classic Low", brand: "Kestrel", category: "footwear",
    pool: "shoes", start: 1, price: 98, was: 98, rating: 4.8, reviews: 1730, stock: 61, sold: 3105,
    colors: [C.white, C.navy], sizes: SHOE_SIZES, featured: true, best: true, date: "2026-01-15",
    desc: "A timeless leather court sneaker with a clean profile, cushioned insole and a durable stitched cupsole. The one pair that goes with everything.",
    highlights: ["Full-grain leather upper", "Cushioned memory-foam insole", "Stitched rubber cupsole", "Wipes clean in seconds"],
  },
  {
    id: "slate-trainer", name: "Slate Gym Trainer", brand: "Stride Lab", category: "footwear",
    pool: "shoes", start: 2, price: 112, was: 140, rating: 4.5, reviews: 508, stock: 0, sold: 870,
    colors: [C.charcoal, C.black], sizes: SHOE_SIZES, date: "2026-02-26",
    desc: "A stable, flat-soled cross-trainer built for lifts, circuits and jump rope. A locked-in heel and wide forefoot keep you planted.",
    highlights: ["Stable low-profile midsole", "Reinforced rope-guard side", "Wide toe box", "Anti-slip outsole"],
  },
  {
    id: "pulse-knit", name: "Pulse Knit Sneaker", brand: "Hollis", category: "footwear",
    pool: "shoes", start: 3, price: 86, was: 120, rating: 4.4, reviews: 674, stock: 38, sold: 1210,
    colors: [C.white, C.sage, C.rose], sizes: SHOE_SIZES, date: "2026-04-14",
    desc: "A sock-like knit sneaker with stretch collar and cushioned sole. Machine washable and light enough to forget you're wearing them.",
    highlights: ["Recycled-yarn knit upper", "Stretch sock-fit collar", "Machine washable", "Ultra-light 240g"],
  },
  {
    id: "rose-studio", name: "Rose Studio Sneaker", brand: "Hollis", category: "footwear",
    pool: "shoes", start: 4, price: 105, was: 135, rating: 4.6, reviews: 389, stock: 4, sold: 760,
    colors: [C.rose, C.ivory], sizes: SHOE_SIZES, featured: true, date: "2026-05-02",
    desc: "A soft-toned lifestyle sneaker with a sculpted platform sole and padded collar. Made for city days and streetwear fits.",
    highlights: ["Premium suede-touch upper", "30mm sculpted platform", "Padded collar", "Vegan materials"],
  },
  {
    id: "cloud-walk", name: "CloudWalk Everyday", brand: "Kestrel", category: "footwear",
    pool: "shoes", start: 5, price: 118, was: 150, rating: 4.7, reviews: 952, stock: 29, sold: 1840,
    colors: [C.white, C.black, C.tan], sizes: SHOE_SIZES, best: true, date: "2026-03-30",
    desc: "A walking sneaker designed with podiatrists for all-day comfort, featuring arch support, a rocker sole, and a breathable lining.",
    highlights: ["Podiatrist-tested arch support", "Rocker sole for smooth strides", "Moisture-wicking lining", "Removable insole"],
  },

  // ───────── Electronics ─────────
  {
    id: "halo-pro", name: "Halo Pro ANC Headphones", brand: "Auralis", category: "electronics",
    pool: "audio", start: 0, price: 219, was: 299, rating: 4.8, reviews: 3412, stock: 26, sold: 4880,
    colors: [C.white, C.black, C.silver], featured: true, best: true, date: "2026-04-08",
    desc: "Flagship wireless headphones with adaptive noise cancelling, 40mm beryllium drivers and 50 hours of battery life. Studio-grade clarity wherever you are.",
    highlights: ["Adaptive active noise cancelling", "50-hour battery, 5-min = 4 hrs", "Multipoint Bluetooth 5.4", "Memory-foam ear cushions"],
  },
  {
    id: "pulse-air", name: "Pulse Air Wireless", brand: "Auralis", category: "electronics",
    pool: "audio", start: 2, price: 129, was: 169, rating: 4.5, reviews: 1486, stock: 52, sold: 2790,
    colors: [C.white, C.navy], date: "2026-02-20",
    desc: "Lightweight over-ear headphones with punchy, balanced sound and a foldable design. Fast pairing and a comfortable all-day fit.",
    highlights: ["32-hour battery life", "Foldable travel design", "Built-in mic with ENC", "USB-C fast charge"],
  },
  {
    id: "studio-one", name: "Studio One Over-Ear", brand: "Soniq", category: "electronics",
    pool: "audio", start: 5, price: 179, was: 179, rating: 4.6, reviews: 867, stock: 3, sold: 920,
    colors: [C.black, C.sand], featured: true, date: "2026-05-04",
    desc: "A warm, detailed tuning for long listening sessions. Plush protein-leather pads, a metal headband and a detachable cable for wired listening.",
    highlights: ["Hi-res audio certified", "Protein-leather ear pads", "Wired + wireless modes", "Carry case included"],
  },
  {
    id: "orbit-s2", name: "Orbit S2 Smartwatch", brand: "Orbit", category: "electronics",
    pool: "watches", start: 0, price: 249, was: 329, rating: 4.7, reviews: 2210, stock: 33, sold: 3650,
    colors: [C.black, C.silver, C.rose], featured: true, best: true, date: "2026-03-05",
    desc: "A bright AMOLED smartwatch with advanced health tracking, built-in GPS and a week of battery. Calls, messages and workouts — right on your wrist.",
    highlights: ["1.4\" always-on AMOLED display", "Built-in GPS + heart rate + SpO₂", "7-day battery life", "5 ATM water resistance"],
  },
  {
    id: "pulse-band", name: "Pulse Band Fit Tracker", brand: "Orbit", category: "electronics",
    pool: "watches", start: 3, price: 59, was: 79, rating: 4.3, reviews: 1893, stock: 85, sold: 5120,
    colors: [C.black, C.violet, C.sage], best: true, date: "2026-01-22",
    desc: "A slim activity tracker with sleep scoring, 100+ workout modes and 14-day battery life. The easiest way to start building healthy habits.",
    highlights: ["14-day battery life", "100+ workout modes", "Sleep & stress tracking", "Swim-proof design"],
  },
  {
    id: "orbit-lite", name: "Orbit Lite Sport Watch", brand: "Orbit", category: "electronics",
    pool: "watches", start: 1, price: 159, was: 199, rating: 4.4, reviews: 733, stock: 19, sold: 1160,
    colors: [C.black, C.olive], date: "2026-04-27",
    desc: "A rugged sports watch with multi-band GPS, training insights and a sapphire-coated lens built to take a beating.",
    highlights: ["Multi-band GPS", "Training load insights", "Scratch-resistant lens", "10-day battery"],
  },

  // ───────── Accessories ─────────
  {
    id: "milan-tote", name: "Milan Leather Tote", brand: "Maison Kade", category: "accessories",
    pool: "bags", start: 0, price: 189, was: 249, rating: 4.8, reviews: 524, stock: 14, sold: 640,
    colors: [C.tan, C.black], featured: true, best: true, date: "2026-02-14",
    desc: "A structured tote in full-grain Italian leather with a suede-lined interior, a magnetic closure and room for a 14\" laptop.",
    highlights: ["Full-grain Italian leather", "Fits 14\" laptop", "Suede-lined interior", "Detachable pouch"],
  },
  {
    id: "noir-crossbody", name: "Noir Crossbody Bag", brand: "Atelier 9", category: "accessories",
    pool: "bags", start: 2, price: 119, was: 160, rating: 4.6, reviews: 391, stock: 23, sold: 880,
    colors: [C.black, C.tan], date: "2026-03-26",
    desc: "A compact crossbody in smooth leather with gold-tone hardware and an adjustable strap. Carries the essentials with effortless polish.",
    highlights: ["Smooth vegetable-tanned leather", "Adjustable strap", "Two interior compartments", "Gold-tone hardware"],
  },
  {
    id: "atelier-satchel", name: "Atelier Wine Satchel", brand: "Atelier 9", category: "accessories",
    pool: "bags", start: 5, price: 139, was: 139, rating: 4.5, reviews: 207, stock: 9, sold: 310,
    colors: [C.red, C.black, C.ivory], featured: true, date: "2026-05-05",
    desc: "A sculpted top-handle satchel in rich pebbled leather. Dress it up with the strap or carry it by hand.",
    highlights: ["Pebbled leather", "Top handle + shoulder strap", "Zip closure", "Interior slip pockets"],
  },
  {
    id: "chrono-classic", name: "Chrono Classic Watch", brand: "Chronos & Co.", category: "accessories",
    pool: "watches", start: 5, price: 199, was: 260, rating: 4.7, reviews: 468, stock: 16, sold: 590,
    colors: [C.black, C.tan], featured: true, best: true, date: "2026-01-09",
    desc: "A refined chronograph with a sapphire crystal, stainless steel case and Italian leather strap. Understated, precise and made to last.",
    highlights: ["Sapphire crystal glass", "Stainless steel case 41mm", "Quartz chronograph movement", "Italian leather strap"],
  },
  {
    id: "meridian-auto", name: "Meridian Automatic", brand: "Chronos & Co.", category: "accessories",
    pool: "watches", start: 4, price: 349, was: 420, rating: 4.9, reviews: 138, stock: 7, sold: 160,
    colors: [C.black, C.gold], date: "2026-04-18",
    desc: "A self-winding automatic watch with an exhibition caseback, 40-hour power reserve and a guilloché dial.",
    highlights: ["Automatic self-winding movement", "Exhibition caseback", "40-hour power reserve", "50m water resistance"],
  },
  {
    id: "roman-dial", name: "Heritage Roman Dial", brand: "Chronos & Co.", category: "accessories",
    pool: "watches", start: 6, price: 229, was: 229, rating: 4.6, reviews: 175, stock: 11, sold: 255,
    colors: [C.silver, C.gold], date: "2026-05-08",
    desc: "A dress watch with Roman numerals, a domed crystal and a brushed steel bracelet. Heirloom character at an everyday price.",
    highlights: ["Roman numeral dial", "Domed crystal", "Brushed steel bracelet", "Japanese quartz movement"],
  },

  // ───────── Home ─────────
  {
    id: "arc-lamp", name: "Arc Pendant Lamp", brand: "Hearth & Home", category: "home",
    pool: "home", start: 0, price: 139, was: 185, rating: 4.7, reviews: 312, stock: 18, sold: 420,
    colors: [C.black, C.gold], featured: true, date: "2026-03-09",
    desc: "A sculptural pendant lamp with a hand-spun metal shade and a warm, diffused glow. Pairs beautifully above a dining table or entryway.",
    highlights: ["Hand-spun metal shade", "Adjustable 1.5m cord", "E27 bulb (not included)", "Dimmer compatible"],
  },
  {
    id: "terra-vase", name: "Terra Ceramic Vase", brand: "Terra Studio", category: "home",
    pool: "home", start: 4, price: 54, was: 70, rating: 4.8, reviews: 244, stock: 40, sold: 690,
    colors: [C.terracotta, C.ivory, C.sage], best: true, date: "2026-02-03",
    desc: "A hand-thrown stoneware vase with a matte reactive glaze. Every piece is unique — striking with stems, sculptural on its own.",
    highlights: ["Hand-thrown stoneware", "Food-safe matte glaze", "Waterproof interior", "H 28cm"],
  },
  {
    id: "glass-bloom", name: "Glass Bloom Vase", brand: "Terra Studio", category: "home",
    pool: "home", start: 2, price: 42, was: 42, rating: 4.5, reviews: 158, stock: 56, sold: 372,
    colors: [C.white, C.sky], date: "2026-04-11",
    desc: "A mouth-blown glass vase with a soft organic silhouette. Perfect for a single stem or a loose bouquet.",
    highlights: ["Mouth-blown glass", "Organic silhouette", "Dishwasher safe", "H 22cm"],
  },
  {
    id: "nordic-frames", name: "Nordic Frame Set (3-pack)", brand: "Hearth & Home", category: "home",
    pool: "home", start: 3, price: 74, was: 98, rating: 4.4, reviews: 421, stock: 33, sold: 810,
    colors: [C.sand, C.black], date: "2026-01-31",
    desc: "A trio of solid oak frames with museum-grade acrylic and mats — build a gallery wall in minutes.",
    highlights: ["Solid oak frames", "UV-protective acrylic", "Includes mounts + hardware", "3 sizes included"],
  },
  {
    id: "oak-credenza", name: "Oak Credenza Console", brand: "Hearth & Home", category: "home",
    pool: "home", start: 1, price: 389, was: 520, rating: 4.9, reviews: 96, stock: 6, sold: 118,
    colors: [C.sand, C.black], featured: true, date: "2026-02-18",
    desc: "A solid oak console with slatted doors and soft-close hinges. Plenty of hidden storage with mid-century lines.",
    highlights: ["Solid oak + veneer", "Soft-close doors", "Adjustable shelf", "W 140cm × D 38cm × H 72cm"],
  },
  {
    id: "wheat-decor", name: "Dried Wheat & Vase Set", brand: "Terra Studio", category: "home",
    pool: "home", start: 5, price: 36, was: 48, rating: 4.3, reviews: 187, stock: 64, sold: 540,
    colors: [C.sand], date: "2026-05-01",
    desc: "A curated set of long-lasting dried wheat stems and a ceramic bud vase. A warm, textural touch for shelves and consoles.",
    highlights: ["Naturally dried stems", "Includes bud vase", "No watering needed", "Lasts 12+ months"],
  },

  // ───────── Beauty ─────────
  {
    id: "niacinamide-serum", name: "Niacinamide 10% Clarity Serum", brand: "Dewdrop", category: "beauty",
    pool: "beauty", start: 0, price: 24, was: 32, rating: 4.6, reviews: 4218, stock: 120, sold: 9320,
    colors: [C.white], featured: true, best: true, date: "2026-01-12",
    desc: "A lightweight serum with 10% niacinamide and 1% zinc to visibly minimise pores, balance oil and even skin tone. Fragrance-free.",
    highlights: ["10% niacinamide + 1% zinc", "30ml dropper bottle", "Fragrance-free", "Dermatologist tested"],
  },
  {
    id: "rosehip-oil", name: "Cold-Pressed Rosehip Glow Oil", brand: "Ela Botanics", category: "beauty",
    pool: "beauty", start: 7, price: 28, was: 28, rating: 4.7, reviews: 1325, stock: 72, sold: 3410,
    colors: [C.terracotta], best: true, date: "2026-03-21",
    desc: "Pure, cold-pressed rosehip seed oil rich in vitamins A and E. Leaves skin plump, radiant and comfortable.",
    highlights: ["100% pure rosehip oil", "Cold-pressed, unrefined", "30ml amber glass", "Vegan & cruelty-free"],
  },
  {
    id: "barrier-cream", name: "Hydra Barrier Repair Cream", brand: "Lumina Skin", category: "beauty",
    pool: "beauty", start: 6, price: 38, was: 48, rating: 4.8, reviews: 2056, stock: 44, sold: 4120,
    colors: [C.white], featured: true, date: "2026-02-24",
    desc: "A rich-but-fast-absorbing moisturiser with ceramides and squalane that restores the skin barrier and locks in hydration for 72 hours.",
    highlights: ["3 ceramides + squalane", "72-hour hydration", "Suitable for sensitive skin", "50ml pot"],
  },
  {
    id: "toner-duo", name: "Milk Drops & Toner Duo", brand: "Lumina Skin", category: "beauty",
    pool: "beauty", start: 4, price: 46, was: 64, rating: 4.5, reviews: 689, stock: 31, sold: 1250,
    colors: [C.white], date: "2026-04-16",
    desc: "A gentle two-step ritual: a milky cleanser and an alcohol-free toner. Removes the day without stripping skin.",
    highlights: ["Gentle milk cleanser 100ml", "Alcohol-free toner 100ml", "pH balanced", "Recyclable packaging"],
  },
  {
    id: "pink-dew-mist", name: "Pink Dew Hydrating Mist", brand: "Dewdrop", category: "beauty",
    pool: "beauty", start: 3, price: 19, was: 25, rating: 4.4, reviews: 912, stock: 0, sold: 2210,
    colors: [C.rose], date: "2026-05-07",
    desc: "A fine, refreshing facial mist with rose water and hyaluronic acid. Instantly revives skin over or under makeup.",
    highlights: ["Rose water + hyaluronic acid", "Ultra-fine mist", "100ml", "Alcohol-free"],
  },
  {
    id: "ritual-trio", name: "The Ritual Serum Trio", brand: "Ela Botanics", category: "beauty",
    pool: "beauty", start: 1, price: 69, was: 96, rating: 4.7, reviews: 534, stock: 25, sold: 1090,
    colors: [C.sage], featured: true, date: "2026-03-14",
    desc: "A giftable trio of our best-selling serums — brightening vitamin C, plumping hyaluronic and soothing niacinamide.",
    highlights: ["3 × 15ml serums", "Vitamin C, HA, niacinamide", "Gift-ready box", "Save 28%"],
  },
];

export const PRODUCTS: Product[] = seeds.map((s) => ({
  id: s.id,
  name: s.name,
  brand: s.brand,
  category: s.category,
  description: s.desc,
  highlights: s.highlights,
  price: s.price,
  originalPrice: s.was,
  images: imgs(s.pool, s.start, 3),
  rating: s.rating,
  reviewCount: s.reviews,
  stock: s.stock,
  soldCount: s.sold,
  colors: s.colors,
  sizes: s.sizes ?? [],
  featured: Boolean(s.featured),
  bestSeller: Boolean(s.best),
  createdAt: s.date,
}));

export const BRANDS: string[] = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
export const COLOR_OPTIONS: ProductColor[] = Array.from(
  new Map(PRODUCTS.flatMap((p) => p.colors).map((c) => [c.name, c])).values(),
).sort((a, b) => a.name.localeCompare(b.name));
