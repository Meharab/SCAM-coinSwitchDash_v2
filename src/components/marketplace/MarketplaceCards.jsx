"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { RatingRow } from "./RatingRow";
import { cn } from "@/lib/utils";
import { getLocationPublicUrl } from "./location-url";

const formatBookingMeta = (business) => {
  const parts = [];

  if (business.last_booking_total > 0) {
    parts.push(
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(business.last_booking_total),
    );
  }

  if (business.last_booking_summary) {
    parts.push(business.last_booking_summary);
  }

  return parts.join(" · ");
};

export function BookAgainCard({ business }) {
  const publicUrl = getLocationPublicUrl(business);
  const bookedAt = [business.last_booking_date, business.last_booking_time]
    .filter(Boolean)
    .join(" at ");
  const bookingMeta = formatBookingMeta(business);

  return (
    <Link
      href={publicUrl}
      className="grid min-w-[320px] grid-cols-[120px_minmax(0,1fr)] overflow-hidden rounded-xl border border-neutral-200 bg-white transition hover:border-neutral-300 md:min-w-[326px]"
    >
      <div className="aspect-square overflow-hidden bg-neutral-100">
        <img
          src={business.coverImage}
          alt={business.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 p-4">
        <p className="truncate text-sm font-semibold text-neutral-950">
          {business.name}
        </p>
        {bookedAt && (
          <p className="mt-1 text-sm text-neutral-700">{bookedAt}</p>
        )}
        {bookingMeta && (
          <p className="mt-1 truncate text-sm text-neutral-500">
            {bookingMeta}
          </p>
        )}
        <span className="text-fe-primary mt-4 inline-block text-sm font-medium">
          Book again
        </span>
      </div>
    </Link>
  );
}

export function VenueCard({ business }) {
  const publicUrl = getLocationPublicUrl(business);
  const shortAddress =
    business.short_address ||
    business.area_city ||
    business.location ||
    [business.location_name, business.city].filter(Boolean).join(", ");

  return (
    <Link href={publicUrl} className="group block min-w-0">
      <div className="aspect-[1.78] overflow-hidden rounded-xl bg-neutral-100">
        <img
          src={business.coverImage}
          alt={business.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-3 space-y-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 truncate text-base font-semibold text-neutral-950">
            {business.name}
          </h3>
          <RatingRow
            rating={business.rating}
            reviews={business.reviews}
            className="shrink-0 [&_span]:text-sm"
          />
        </div>
        <p className="truncate text-sm text-neutral-500">
          {shortAddress || business.name}
        </p>
        <p className="truncate text-sm text-neutral-500">{business.category}</p>
      </div>
    </Link>
  );
}

export function HorizontalRail({
  title,
  children,
  itemClassName = "min-w-[280px] sm:min-w-[320px] lg:min-w-0 lg:flex-[0_0_calc((100%_-_72px)_/_4)]",
}) {
  const railRef = React.useRef(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(false);

  const updateScrollState = React.useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;

    const maxScrollLeft = rail.scrollWidth - rail.clientWidth;
    setCanScrollLeft(rail.scrollLeft > 4);
    setCanScrollRight(rail.scrollLeft < maxScrollLeft - 4);
  }, []);

  React.useEffect(() => {
    updateScrollState();

    const rail = railRef.current;
    if (!rail) return;

    rail.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      rail.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, children]);

  const scrollRail = (direction) => {
    const rail = railRef.current;
    if (!rail) return;

    rail.scrollBy({
      left:
        direction === "next"
          ? rail.clientWidth * 0.82
          : -rail.clientWidth * 0.82,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative">
      <div className="mb-7">
        <h2 className="text-2xl font-semibold text-neutral-950 md:text-3xl">
          {title}
        </h2>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute top-0 left-0 z-10 hidden aspect-[1.78] w-[calc((100%-72px)/4)] items-center lg:flex">
          <button
            type="button"
            onClick={() => scrollRail("prev")}
            disabled={!canScrollLeft}
            className="pointer-events-auto -ml-6 flex size-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950 shadow-sm transition hover:border-neutral-300 disabled:pointer-events-none disabled:opacity-40"
            aria-label={`Previous ${title}`}
          >
            <ArrowLeft className="size-5" />
          </button>
        </div>
        <div className="pointer-events-none absolute top-0 right-0 z-10 hidden aspect-[1.78] w-[calc((100%-72px)/4)] items-center justify-end lg:flex">
          <button
            type="button"
            onClick={() => scrollRail("next")}
            disabled={!canScrollRight}
            className="pointer-events-auto -mr-6 flex size-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950 shadow-sm transition hover:border-neutral-300 disabled:pointer-events-none disabled:opacity-40"
            aria-label={`Next ${title}`}
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
        <div
          ref={railRef}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-2 md:-mx-8 md:px-8 lg:mx-0 lg:px-0"
        >
          {React.Children.map(children, (child) => (
            <div className={cn("snap-start", itemClassName)}>{child}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
