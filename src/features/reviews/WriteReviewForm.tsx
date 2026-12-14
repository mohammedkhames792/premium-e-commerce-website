import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { useProductsStore } from "@/stores/productsStore";
import { generateId } from "@/utils/format";
import { cn } from "@/utils/cn";

const schema = z.object({
  author: z.string().trim().min(2, "Please enter your name").max(40, "Name is too long"),
  rating: z.number().min(1, "Please select a rating").max(5),
  title: z.string().trim().min(3, "Add a short headline").max(80, "Headline is too long"),
  comment: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(600, "Please keep it under 600 characters"),
});

type FormValues = z.infer<typeof schema>;

const fieldClass =
  "w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted focus:border-brand focus:ring-4 focus:ring-brand/10 aria-[invalid=true]:border-rose-500";

export function WriteReviewForm({ productId, onDone }: { productId: string; onDone: () => void }) {
  const addReview = useProductsStore((s) => s.addReview);
  const [hover, setHover] = useState(0);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { author: "", rating: 0, title: "", comment: "" },
  });

  const onSubmit = (values: FormValues) => {
    addReview({
      id: generateId("REV"),
      productId,
      ...values,
      date: new Date().toISOString(),
      verified: false,
      isLocal: true,
    });
    toast.success("Thanks for your review!", { description: "It's saved in this browser (demo only)." });
    onDone();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mb-8 space-y-4 rounded-3xl border border-brand/30 bg-brand-soft/40 p-5 sm:p-6">
      <div>
        <h3 className="text-lg font-bold text-ink">Write a review</h3>
        <p className="text-xs text-muted">Simulated — your review is only stored in your browser.</p>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-ink">Your rating</p>
        <Controller
          control={control}
          name="rating"
          render={({ field }) => (
            <div className="flex gap-1" role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={field.value === n}
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  onMouseEnter={() => setHover(n)}
                  onClick={() => field.onChange(n)}
                  className="cursor-pointer p-0.5"
                >
                  <Star className={cn("h-8 w-8 transition", (hover || field.value) >= n ? "fill-amber-400 text-amber-400" : "text-line")} />
                </button>
              ))}
            </div>
          )}
        />
        {errors.rating && <p className="mt-1 text-xs font-medium text-rose-600" role="alert">{errors.rating.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rv-author" className="mb-1.5 block text-sm font-semibold text-ink">Name</label>
          <input id="rv-author" placeholder="Jane D." aria-invalid={Boolean(errors.author)} {...register("author")} className={fieldClass} />
          {errors.author && <p className="mt-1 text-xs font-medium text-rose-600" role="alert">{errors.author.message}</p>}
        </div>
        <div>
          <label htmlFor="rv-title" className="mb-1.5 block text-sm font-semibold text-ink">Headline</label>
          <input id="rv-title" placeholder="Sum it up in a few words" aria-invalid={Boolean(errors.title)} {...register("title")} className={fieldClass} />
          {errors.title && <p className="mt-1 text-xs font-medium text-rose-600" role="alert">{errors.title.message}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="rv-comment" className="mb-1.5 block text-sm font-semibold text-ink">Review</label>
        <textarea id="rv-comment" rows={4} placeholder="What did you like or dislike?" aria-invalid={Boolean(errors.comment)} {...register("comment")} className={fieldClass} />
        {errors.comment && <p className="mt-1 text-xs font-medium text-rose-600" role="alert">{errors.comment.message}</p>}
      </div>
      <Button type="submit">Submit review</Button>
    </form>
  );
}
