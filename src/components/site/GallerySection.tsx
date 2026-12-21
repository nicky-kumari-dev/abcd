import { Expand, ImageOff } from "lucide-react";
import { useState } from "react";

import { Lightbox } from "@/components/site/Lightbox";
import type { GalleryItem } from "@/lib/gallery.functions";

/** Curated dark-framed photo gallery of real school moments with fullscreen lightbox. */
export function GallerySection({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="border-t border-white/[0.06] bg-[#0B1324] py-20 text-[#F4F7FB] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#EAB348] uppercase">
              Photo Gallery
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-3xl lg:text-[2.25rem]">
              Moments From Our Campus
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8B8D0] sm:text-base">
              Celebrations, activities, and everyday learning — captured at our school. Click any
              photograph to view it full screen.
            </p>
          </div>
          {items.length > 0 && (
            <span className="inline-flex self-start rounded-md border border-white/10 bg-[#131F36] px-3 py-1.5 text-xs font-medium text-[#B4C2D9] sm:self-end">
              {items.length} {items.length === 1 ? "Photograph" : "Photographs"}
            </span>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-white/15 bg-[#121D33] py-16 text-center">
            <ImageOff className="mx-auto h-9 w-9 text-[#7D91B0]" />
            <p className="mt-3 text-sm text-[#94A6C4]">No gallery images available right now.</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(i)}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#131F36] text-left transition-all duration-200 hover:border-[#EAB348]/40 focus:ring-2 focus:ring-[#EAB348] focus:outline-none"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.url}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1324]/75 text-white/90 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <span className="flex items-center justify-between gap-3 px-4 py-3.5 text-sm font-medium text-[#E2EAF6]">
                  <span className="line-clamp-1">{item.caption}</span>
                  <span className="shrink-0 text-xs font-semibold text-[#2DD4BF]">View</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {active !== null && (
        <Lightbox
          items={items}
          index={active}
          onIndexChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
}
