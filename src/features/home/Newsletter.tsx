import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Mail } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { subscribeToNewsletter } from "@/services/shopService";
import { useUIStore } from "@/stores/uiStore";

const schema = z.object({ email: z.string().trim().min(1, "Please enter your email").email("Enter a valid email address") });
type FormValues = z.infer<typeof schema>;

export function Newsletter() {
  const subscribed = useUIStore((s) => s.newsletterEmail);
  const setEmail = useUIStore((s) => s.setNewsletterEmail);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const mutation = useMutation({
    mutationFn: (values: FormValues) => subscribeToNewsletter(values.email),
    onSuccess: ({ email }) => {
      setEmail(email);
      toast.success("You're on the list!", { description: "Check your inbox for 10% off (just kidding — demo only)." });
      reset();
    },
    onError: () => toast.error("Something went wrong. Please try again."),
  });

  return (
    <section id="newsletter" className="container-x scroll-mt-24 pt-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand to-accent px-6 py-14 text-center sm:px-12">
        <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="relative mx-auto max-w-xl">
          <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
            <Mail className="h-7 w-7" />
          </span>
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">Get 10% off your first order</h2>
          <p className="mt-3 text-sm text-white/80 sm:text-base">Join the Velora list for early access to drops, exclusive offers and style notes.</p>

          {subscribed ? (
            <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 text-sm font-semibold text-white">
              <CheckCircle2 className="h-5 w-5" /> Subscribed as {subscribed}
            </div>
          ) : (
            <form onSubmit={handleSubmit((v) => mutation.mutate(v))} noValidate className="mt-8">
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    {...register("email")}
                    className="h-13 w-full rounded-full bg-white px-6 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:ring-4 focus:ring-white/30"
                  />
                </div>
                <Button type="submit" size="lg" variant="dark" loading={mutation.isPending} className="!bg-gray-950 !text-white">
                  Subscribe
                </Button>
              </div>
              {errors.email && <p className="mt-2 text-sm font-medium text-white" role="alert">{errors.email.message}</p>}
              <p className="mt-4 text-xs text-white/70">Demo only — your email is stored in this browser and never sent anywhere.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
