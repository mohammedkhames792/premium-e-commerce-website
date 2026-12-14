import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

export function ProductCarousel({ products }: { products: Product[] }) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const sync = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });

  const arrow =
    "absolute top-[38%] z-10 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line bg-bg text-ink shadow-lg transition hover:bg-surface disabled:pointer-events-none disabled:opacity-0 lg:flex";

  return (
    <div className="relative">
      <Swiper
        modules={[Navigation]}
        onSwiper={(s) => {
          setSwiper(s);
          sync(s);
        }}
        onSlideChange={sync}
        onResize={sync}
        spaceBetween={16}
        slidesPerView={1.5}
        breakpoints={{
          480: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 4, spaceBetween: 20 },
        }}
        style={{ paddingBottom: 8 }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="!h-auto">
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
      <button aria-label="Previous products" className={`${arrow} -left-5`} disabled={edges.start} onClick={() => swiper?.slidePrev()}>
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button aria-label="Next products" className={`${arrow} -right-5`} disabled={edges.end} onClick={() => swiper?.slideNext()}>
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
