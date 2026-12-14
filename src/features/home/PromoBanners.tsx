import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";

const banners = [
  {
    eyebrow: "Sound Studio",
    title: "Up to 30% off premium audio",
    text: "Noise-cancelling headphones and wearables built to move with you.",
    to: "/shop?category=electronics",
    image:
      "https://images.pexels.com/photos/3756912/pexels-photo-3756912.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=700",
    tone: "from-indigo-950/90 via-indigo-900/60 to-transparent",
  },
  {
    eyebrow: "Step into spring",
    title: "Fresh kicks from $86",
    text: "Lightweight trainers and court classics — all-day comfort, zero compromise.",
    to: "/shop?category=footwear",
    image:
      "https://images.pexels.com/photos/27008326/pexels-photo-27008326.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=700",
    tone: "from-violet-950/90 via-violet-900/60 to-transparent",
  },
];

export function PromoBanners() {
  return (
    <section className="container-x pt-20">
      <div className="grid gap-5 md:grid-cols-2">
        {banners.map((b) => (
          <div key={b.title} className="group relative isolate flex min-h-[340px] overflow-hidden rounded-[2rem] sm:min-h-[400px]">
            <img src={b.image} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className={`absolute inset-0 -z-10 bg-gradient-to-r ${b.tone}`} />
            <div className="flex max-w-sm flex-col justify-end p-7 sm:p-10">
              <p className="text-xs font-bold tracking-[0.18em] text-white/80 uppercase">{b.eyebrow}</p>
              <h3 className="mt-2 font-display text-3xl leading-tight font-semibold text-white sm:text-4xl">{b.title}</h3>
              <p className="mt-3 text-sm text-white/80">{b.text}</p>
              <Link to={b.to} className={buttonStyles({ variant: "outline", className: "mt-6 w-fit border-white bg-white text-black hover:bg-white/90" })}>
                Shop now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
