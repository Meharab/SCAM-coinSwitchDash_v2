"use client";

import React from "react";
import { ChevronDown, Grid3X3, X } from "lucide-react";

export function PhotoGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = React.useState(null);
  const activeImage =
    typeof activeIndex === "number" ? images[activeIndex] : null;

  const openImage = (index) => setActiveIndex(index);
  const closeImage = () => setActiveIndex(null);
  const showPrevious = () =>
    setActiveIndex((index) => (index === 0 ? images.length - 1 : index - 1));
  const showNext = () =>
    setActiveIndex((index) => (index === images.length - 1 ? 0 : index + 1));

  return (
    <>
      <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-2xl md:grid-cols-4">
        {images.slice(0, 4).map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => openImage(index)}
            className="relative aspect-square overflow-hidden bg-neutral-100 text-left"
          >
            <img
              src={image}
              alt={`${title} photo ${index + 1}`}
              className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
            />
            {index === 3 ? (
              <span className="absolute bottom-4 right-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-neutral-950 shadow-sm">
                <Grid3X3 className="size-4" />
                Show all photos
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {activeImage ? (
        <div className="fixed inset-0 z-[80] bg-[#0d0d0d] text-white">
          <div className="absolute left-5 top-5 text-2xl font-semibold">
            Venue
          </div>
          <div className="absolute left-1/2 top-7 -translate-x-1/2 text-sm font-semibold">
            {activeIndex + 1}/{images.length}
          </div>
          <button
            type="button"
            onClick={closeImage}
            className="absolute right-5 top-5 flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
            aria-label="Close gallery"
          >
            <X className="size-6" />
          </button>

          <button
            type="button"
            onClick={showPrevious}
            className="absolute left-4 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-950"
            aria-label="Previous photo"
          >
            <ChevronDown className="size-5 rotate-90" />
          </button>
          <button
            type="button"
            onClick={showNext}
            className="absolute right-4 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-950"
            aria-label="Next photo"
          >
            <ChevronDown className="size-5 -rotate-90" />
          </button>

          <div className="flex h-full items-center justify-center px-16 py-20">
            <img
              src={activeImage}
              alt={`${title} full size photo`}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
