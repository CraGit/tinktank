"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { assetUrl } from "@/lib/contentful";
import type { ContentfulAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

type GalleryProps = {
  images: ContentfulAsset[];
  showCaptions?: boolean;
};

export default function Gallery({ images, showCaptions = true }: GalleryProps) {
  const [active, setActive] = useState<number | null>(null);
  const isOpen = active !== null;
  const current = isOpen ? images[active] : null;

  const close = useCallback(() => setActive(null), []);

  const showPrev = useCallback(() => {
    setActive((i) => {
      if (i === null || images.length === 0) return i;
      return (i - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const showNext = useCallback(() => {
    setActive((i) => {
      if (i === null || images.length === 0) return i;
      return (i + 1) % images.length;
    });
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, showPrev, showNext]);

  if (!images?.length) return null;

  return (
    <>
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
        {images.map((item, index) => {
          const src = assetUrl(item.fields.file.url);
          const alt =
            item.fields.description ||
            item.fields.title ||
            "TinkTank Coworking";

          return (
            <button
              key={`${item.fields.title}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              className="group relative block h-56 w-full overflow-hidden text-left sm:h-72 md:h-80"
              aria-label={alt}
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
                placeholder="blur"
                blurDataURL={`${src}?fm=jpg&fl=progressive&w=20&q=20`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70" />
              {showCaptions && item.fields.title ? (
                <span className="absolute bottom-4 left-4 text-sm font-semibold text-white md:text-base">
                  {item.fields.title}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {isOpen && current ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.fields.title || "Gallery"}
          onClick={close}
        >
          <button
            type="button"
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            onClick={close}
            aria-label="Close"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {images.length > 1 ? (
            <>
              <button
                type="button"
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-6"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-6"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          ) : null}

          <div
            className="relative flex max-h-[85vh] w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[70vh] w-full max-w-5xl">
              <Image
                src={assetUrl(current.fields.file.url)}
                alt={
                  current.fields.description ||
                  current.fields.title ||
                  "TinkTank Coworking"
                }
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            {current.fields.title ? (
              <p className="mt-4 text-center text-sm font-semibold text-white sm:text-base">
                {current.fields.title}
                <span className={cn("ml-2 font-normal text-white/60")}>
                  {active! + 1} / {images.length}
                </span>
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
