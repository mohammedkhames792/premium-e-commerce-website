import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Rating";
import { FEATURED_TESTIMONIALS } from "@/data/reviews";

export function Testimonials() {
  return (
    <section className="container-x pt-20">
      <SectionHeading
        eyebrow="Customer reviews"
        title="Loved by thousands"
        description="Real-feeling stories from our (fictional) community of happy shoppers."
        actions={
          <div className="hidden items-center gap-2 rounded-full border border-line bg-card px-4 py-2 sm:flex">
            <Stars value={4.8} size={16} />
            <span className="text-sm font-bold text-ink">4.8</span>
            <span className="text-xs text-muted">· 12,480 reviews</span>
          </div>
        }
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED_TESTIMONIALS.map((t) => (
          <figure key={t.id} className="relative flex flex-col rounded-3xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
            <Quote className="mb-4 h-8 w-8 text-brand/30" />
            <Stars value={t.rating} size={16} />
            <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink">“{t.quote}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand to-accent text-sm font-bold text-white">
                {t.author[0]}
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{t.author}</p>
                <p className="text-xs text-muted">{t.location} · {t.product}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
