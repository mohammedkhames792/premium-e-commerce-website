import { Link } from "react-router-dom";
import { AtSign, Camera, CreditCard, Play, RotateCcw, ShieldCheck, Truck, Headphones, Send } from "lucide-react";
import { CATEGORIES, STORE_NAME } from "@/constants";
import { Logo } from "./Logo";

const PERKS = [
  { icon: Truck, title: "Free shipping", text: "On orders over $100" },
  { icon: RotateCcw, title: "30-day returns", text: "Hassle-free exchanges" },
  { icon: ShieldCheck, title: "Secure checkout", text: "Simulated & private" },
  { icon: Headphones, title: "Friendly support", text: "We're here to help" },
];

const linkClass = "text-sm text-muted transition hover:text-brand";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-6 border-b border-line py-10 lg:grid-cols-4">
          {PERKS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <Icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{title}</p>
                <p className="text-xs text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Considered goods for everyday living. {STORE_NAME} is a frontend-only demo storefront — everything you
              see is stored in your browser.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: Camera, label: "Photos", to: "/info/about" },
                { icon: AtSign, label: "Social", to: "/info/contact" },
                { icon: Play, label: "Videos", to: "/info/about" },
                { icon: Send, label: "Updates", to: "/#newsletter" },
              ].map(({ icon: Icon, label, to }) => (
                <Link
                  key={label}
                  to={to}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition hover:border-brand hover:text-brand"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-ink">Shop</h3>
            <ul className="space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link to={`/shop?category=${c.id}`} className={linkClass}>{c.name}</Link>
                </li>
              ))}
              <li><Link to="/shop?sale=1" className={linkClass}>Sale</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-ink">Customer care</h3>
            <ul className="space-y-2.5">
              <li><Link to="/orders" className={linkClass}>Order history</Link></li>
              <li><Link to="/wishlist" className={linkClass}>Wishlist</Link></li>
              <li><Link to="/info/shipping" className={linkClass}>Shipping & delivery</Link></li>
              <li><Link to="/info/returns" className={linkClass}>Returns & exchanges</Link></li>
              <li><Link to="/info/faq" className={linkClass}>FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-ink">Company</h3>
            <ul className="space-y-2.5">
              <li><Link to="/info/about" className={linkClass}>About us</Link></li>
              <li><Link to="/info/contact" className={linkClass}>Contact</Link></li>
              <li><Link to="/info/privacy" className={linkClass}>Privacy policy</Link></li>
              <li><Link to="/info/terms" className={linkClass}>Terms of service</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {STORE_NAME}. Demo project — no real orders or payments.</p>
          <p className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" /> Payments are simulated. Never enter real card details.
          </p>
        </div>
      </div>
    </footer>
  );
}
