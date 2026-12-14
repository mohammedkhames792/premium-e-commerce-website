import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BadgeCheck, PenLine } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Rating";
import { fetchProductReviews } from "@/services/shopService";
import { useProductsStore } from "@/stores/productsStore";
import type { Product } from "@/types";
import { buildDistribution, mergeDistribution } from "@/utils/ratings";
import { formatCompact, formatDate } from "@/utils/format";
import { cn } from "@/utils/cn";
import { WriteReviewForm } from "./WriteReviewForm";

type ReviewSort = "newest" | "highest" | "lowest";

export function ReviewsSection({ product }: { product: Product }) {
  const userReviews = useProductsStore((s) => s.userReviews);
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["reviews", product.id],
    queryFn: () => fetchProductReviews(product.id),
  });

  const [ratingFilter, setRatingFilter] = useState(0);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState<ReviewSort>("newest");
  const [visible, setVisible] = useState(4);
  const [writing, setWriting] = useState(false);

  const local = useMemo(() => userReviews.filter((r) => r.productId === product.id), [userReviews, product.id]);
  const distribution = useMemo(
    () => mergeDistribution(buildDistribution(product.rating, product.reviewCount), local),
    [product.rating, product.reviewCount, local],
  );
  const total = distribution.reduce((a, b) => a + b, 0);
  const average = total ? distribution.reduce((s, c, i) => s + c * (i + 1), 0) / total : 0;

  const reviews = useMemo(() => {
    let list = [...local, ...(data ?? [])];
    if (ratingFilter) list = list.filter((r) => r.rating === ratingFilter);
    if (verifiedOnly) list = list.filter((r) => r.verified);
    return list.sort((a, b) => {
      if (sort === "highest") return b.rating - a.rating;
      if (sort === "lowest") return a.rating - b.rating;
      return +new Date(b.date) - +new Date(a.date);
    });
  }, [local, data, ratingFilter, verifiedOnly, sort]);

  const chip = (active: boolean) =>
    cn(
      "h-9 cursor-pointer rounded-full border px-3.5 text-xs font-semibold transition",
      active ? "border-ink bg-ink text-bg" : "border-line text-ink hover:border-ink/50",
    );

  return (
    <section id="reviews" className="scroll-mt-32 pt-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">Customer reviews</h2>
        <Button variant={writing ? "outline" : "dark"} onClick={() => setWriting((w) => !w)}>
          <PenLine className="h-4 w-4" /> {writing ? "Cancel" : "Write a review"}
        </Button>
      </div>

      <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
        <div className="h-fit rounded-3xl border border-line bg-surface p-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-5xl font-semibold text-ink">{average.toFixed(1)}</span>
            <div>
              <Stars value={average} size={18} />
              <p className="mt-1 text-xs text-muted">{formatCompact(total)} ratings</p>
            </div>
          </div>
          <ul className="mt-6 space-y-2.5">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = distribution[star - 1];
              const pct = total ? (count / total) * 100 : 0;
              return (
                <li key={star}>
                  <button
                    onClick={() => setRatingFilter(ratingFilter === star ? 0 : star)}
                    aria-pressed={ratingFilter === star}
                    className="group flex w-full cursor-pointer items-center gap-3 text-xs"
                  >
                    <span className={cn("w-8 text-left font-semibold", ratingFilter === star ? "text-brand" : "text-ink")}>{star}★</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                      <span className="block h-full rounded-full bg-amber-400 transition-all" style={{ width: `${pct}%` }} />
                    </span>
                    <span className="w-10 text-right text-muted">{Math.round(pct)}%</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-xs text-muted">Click a bar to filter reviews by rating.</p>
        </div>

        <div className="min-w-0">
          {writing && (
            <WriteReviewForm
              productId={product.id}
              onDone={() => {
                setWriting(false);
                setRatingFilter(0);
              }}
            />
          )}

          <div className="mb-5 flex flex-wrap items-center gap-2">
            <button className={chip(ratingFilter === 0)} onClick={() => setRatingFilter(0)}>All</button>
            {[5, 4, 3, 2].map((s) => (
              <button key={s} className={chip(ratingFilter === s)} onClick={() => setRatingFilter(ratingFilter === s ? 0 : s)}>
                {s}★
              </button>
            ))}
            <label className="ml-1 flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink">
              <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="h-4 w-4 cursor-pointer" />
              Verified only
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as ReviewSort)}
              aria-label="Sort reviews"
              className="ml-auto h-9 cursor-pointer rounded-full border border-line bg-card px-3 text-xs font-semibold text-ink outline-none focus:border-brand"
            >
              <option value="newest">Newest</option>
              <option value="highest">Highest rated</option>
              <option value="lowest">Lowest rated</option>
            </select>
          </div>

          {isLoading ? (
            <div className="space-y-4" aria-busy="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-32 animate-pulse rounded-2xl bg-surface" />
              ))}
            </div>
          ) : isError ? (
            <div className="rounded-2xl border border-line p-6 text-center text-sm text-muted">
              We couldn't load reviews. <button className="cursor-pointer font-semibold text-brand underline" onClick={() => refetch()}>Retry</button>
            </div>
          ) : reviews.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted">
              No reviews match these filters yet.
            </p>
          ) : (
            <>
              <ul className="space-y-4">
                {reviews.slice(0, visible).map((r) => (
                  <li key={r.id} className="rounded-2xl border border-line bg-card p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
                          {r.author[0]}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-ink">{r.author}</p>
                          <p className="text-xs text-muted">{formatDate(r.date)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {r.isLocal && <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-600">Your review</span>}
                        {r.verified && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                            <BadgeCheck className="h-4 w-4" /> Verified purchase
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Stars value={r.rating} />
                      <h3 className="text-sm font-bold text-ink">{r.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{r.comment}</p>
                  </li>
                ))}
              </ul>
              {reviews.length > visible && (
                <div className="mt-6 text-center">
                  <Button variant="outline" onClick={() => setVisible((v) => v + 4)}>Show more reviews</Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
