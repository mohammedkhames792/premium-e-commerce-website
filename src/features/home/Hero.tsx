import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, Truck } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";

const img = (id: number, w: number, h: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-40 h-[420px] w-[420px] rounded-full bg-brand/15 blur-3xl" />

      <div className="container-x relative grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <div>
          <motion.span
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-xs font-bold tracking-wider text-brand uppercase shadow-sm"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" /> Spring Edit 2026
          </motion.span>
          <motion.h1
            {...fade(0.08)}
            className="mt-6 font-display text-5xl leading-[1.04] font-semibold tracking-tight text-ink sm:text-6xl xl:text-7xl"
          >
            Considered goods for{" "}
            <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent italic">everyday</span>{" "}
            living.
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Thoughtfully designed fashion, footwear, tech and home essentials — made to last, priced honestly, and
            delivered to your door.
          </motion.p>
          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap gap-3">
            <Link to="/shop?sort=newest" className={buttonStyles({ size: "lg" })}>
              Shop new arrivals <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/shop?sale=1" className={buttonStyles({ size: "lg", variant: "outline" })}>
              Explore the sale
            </Link>
          </motion.div>
          <motion.dl {...fade(0.32)} className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
            {[
              ["12k+", "5-star reviews"],
              ["36", "curated products"],
              ["30 days", "free returns"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl font-semibold text-ink">{value}</dt>
                <dd className="mt-0.5 text-xs text-muted">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto grid w-full max-w-xl grid-cols-5 gap-3 sm:gap-4"
        >
          <Link to="/shop?category=fashion" className="group relative col-span-3 row-span-2 overflow-hidden rounded-[2rem] bg-surface">
            <img src={img(4584644, 700, 980)} alt="Model wearing a blue hoodie" className="h-full min-h-[360px] w-full object-cover transition duration-700 group-hover:scale-105 sm:min-h-[480px]" />
            <span className="absolute bottom-4 left-4 rounded-full bg-bg/90 px-4 py-2 text-xs font-bold text-ink backdrop-blur">Fashion →</span>
          </Link>
          <Link to="/shop?category=footwear" className="group relative col-span-2 overflow-hidden rounded-[2rem] bg-surface">
            <img src={img(19869760, 400, 400)} alt="Sneakers flat lay" className="aspect-square h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          </Link>
          <Link to="/shop?category=electronics" className="group relative col-span-2 overflow-hidden rounded-[2rem] bg-surface">
            <img src={img(3394650, 400, 400)} alt="White wireless headphones" className="aspect-square h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          </Link>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -left-2 flex items-center gap-3 rounded-2xl border border-line bg-bg/95 p-3.5 shadow-xl backdrop-blur sm:-left-8"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-500">
              <Star className="h-5 w-5 fill-current" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">4.8 / 5 rating</p>
              <p className="text-xs text-muted">from 12,480 reviews</p>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 right-0 hidden items-center gap-3 rounded-2xl border border-line bg-bg/95 p-3.5 shadow-xl backdrop-blur sm:flex"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Truck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">Free shipping</p>
              <p className="text-xs text-muted">on orders over $100</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="overflow-hidden border-y border-line bg-surface py-4">
        <div className="flex w-max animate-marquee gap-12 text-sm font-semibold tracking-widest text-muted uppercase">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Northfield", "Stride Lab", "Auralis", "Maison Kade", "Orbit", "Terra Studio", "Dewdrop", "Chronos & Co.", "Kestrel", "Lumina Skin"].map((b) => (
              <span key={`${k}-${b}`} className="flex items-center gap-12">
                {b} <span className="text-brand">✦</span>
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
