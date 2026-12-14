import { useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { cn } from "@/utils/cn";

interface ProductGalleryProps {
  images: string[];
  alt: string;
}

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const go = (next: number) => {
    setIndex((next + images.length) % images.length);
    setZoomed(false);
  };

  const track = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row">
      <div className="flex gap-3 overflow-x-auto lg:max-h-[640px] lg:flex-col lg:overflow-y-auto" role="tablist" aria-label="Product images">
        {images.map((src, i) => (
          <button
            key={src}
            role="tab"
            aria-selected={i === index}
            aria-label={`Show image ${i + 1}`}
            onClick={() => go(i)}
            className={cn(
              "h-20 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-surface transition sm:h-24 sm:w-20",
              i === index ? "border-brand" : "border-transparent opacity-70 hover:opacity-100",
            )}
          >
            <img src={src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <div
        className={cn(
          "relative aspect-[4/5] flex-1 overflow-hidden rounded-3xl bg-surface",
          zoomed ? "cursor-zoom-out" : "cursor-zoom-in",
        )}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setZoomed(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setZoomed(false);
        }}
        onPointerMove={(e) => zoomed && track(e)}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") {
            track(e);
            setZoomed((z) => !z);
          }
        }}
      >
        <img
          src={images[index]}
          alt={alt}
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-200 ease-out select-none"
          style={{
            transform: zoomed ? "scale(2.1)" : "scale(1)",
            transformOrigin: `${origin.x}% ${origin.y}%`,
          }}
        />

        <span className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-bg/90 px-3 py-1.5 text-xs font-medium text-ink shadow backdrop-blur">
          {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{zoomed ? "Move to pan" : "Hover to zoom"}</span>
          <span className="sm:hidden">{zoomed ? "Tap to reset" : "Tap to zoom"}</span>
        </span>

        {images.length > 1 && (
          <>
            <button
              aria-label="Previous image"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => go(index - 1)}
              className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-bg/90 text-ink shadow transition hover:bg-bg"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next image"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => go(index + 1)}
              className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-bg/90 text-ink shadow transition hover:bg-bg"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
