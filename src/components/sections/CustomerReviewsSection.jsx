"use client";

import React from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const customerReviews = [
  {
    name: "Emily Johnson",
    location: "New York, USA",
    review:
      "Super easy to book appointments and discover new salons. I found my go-to place through Zobliss.",
    rating: 5,
  },
  {
    name: "Maya Patel",
    location: "Chicago, USA",
    review:
      "I love being able to compare services, reviews and availability in one place before I book.",
    rating: 5,
  },
  {
    name: "Sophia Martinez",
    location: "Austin, USA",
    review:
      "Booking is quick, the reminders are helpful, and every appointment has felt smooth from start to finish.",
    rating: 5,
  },
  {
    name: "Olivia Brown",
    location: "Los Angeles, USA",
    review:
      "Zobliss makes it simple to find quality beauty services nearby without calling around.",
    rating: 5,
  },
  {
    name: "Ava Williams",
    location: "Miami, USA",
    review:
      "The salons I have booked through Zobliss have been professional, clean and easy to trust.",
    rating: 5,
  },
  {
    name: "Grace Miller",
    location: "Seattle, USA",
    review:
      "I booked a last-minute appointment in minutes. The whole experience felt polished and reliable.",
    rating: 5,
  },
  {
    name: "Natalie Davis",
    location: "Boston, USA",
    review:
      "It is my first stop when I want to try a new service. The marketplace feels curated, not cluttered.",
    rating: 5,
  },
  {
    name: "Chloe Anderson",
    location: "Denver, USA",
    review:
      "Clear prices, real availability and great providers. Zobliss takes the guesswork out of booking.",
    rating: 5,
  },
];

function StarRating({ rating }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: rating }).map((_, index) => (
        <Star
          key={index}
          className="text-fe-primary size-4 fill-current"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <article className="flex h-[282px] flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
      <div>
        <StarRating rating={review.rating} />
        <p className="mt-5 text-base leading-7 text-neutral-800 md:text-lg">
          &ldquo;{review.review}&rdquo;
        </p>
      </div>
      <div className="mt-8">
        <p className="font-semibold text-neutral-950">{review.name}</p>
        <p className="mt-1 text-sm text-neutral-500">{review.location}</p>
      </div>
    </article>
  );
}

const getCardsPerView = () => {
  if (typeof window === "undefined") return 3;
  if (window.matchMedia("(min-width: 1024px)").matches) return 3;
  if (window.matchMedia("(min-width: 640px)").matches) return 2;
  return 1;
};

const REVIEW_CARD_GAP = 24;

export function CustomerReviewsSection() {
  const viewportRef = React.useRef(null);
  const trackRef = React.useRef(null);
  const [index, setIndex] = React.useState(0);
  const [groupSize, setGroupSize] = React.useState(3);
  const [viewportWidth, setViewportWidth] = React.useState(0);
  const cardWidth =
    viewportWidth > 0
      ? (viewportWidth - REVIEW_CARD_GAP * (groupSize - 1)) / groupSize
      : 0;
  const maxIndex = Math.ceil(customerReviews.length / groupSize) - 1;
  const visibleIndex = Math.min(index, maxIndex);
  const renderedReviews = React.useMemo(() => {
    const renderedCardCount = (maxIndex + 1) * groupSize;

    return Array.from({ length: renderedCardCount }, (_, reviewIndex) => ({
      ...customerReviews[reviewIndex % customerReviews.length],
      renderedIndex: reviewIndex,
    }));
  }, [groupSize, maxIndex]);
  const isAtStart = visibleIndex === 0;
  const isAtEnd = visibleIndex === maxIndex;

  React.useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new ResizeObserver(([entry]) => {
      setViewportWidth(entry.contentRect.width);
      setGroupSize(getCardsPerView());
    });

    observer.observe(viewport);

    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport || cardWidth <= 0) return;

    const translateX = visibleIndex * (cardWidth + REVIEW_CARD_GAP) * groupSize;
    viewport.style.setProperty("--review-card-width", `${cardWidth}px`);
    track.style.transform = `translateX(-${translateX}px)`;
  }, [cardWidth, groupSize, visibleIndex]);

  const goToPreviousGroup = () => setIndex(Math.max(visibleIndex - 1, 0));

  const goToNextGroup = () => setIndex(Math.min(visibleIndex + 1, maxIndex));

  return (
    <section className="bg-white px-5 pt-2 pb-16 md:px-8 md:pb-20">
      <div className="mx-auto max-w-[1390px]">
        <div className="mb-8 flex flex-col gap-5 border-t border-neutral-200 pt-10 sm:flex-row sm:items-end sm:justify-between md:mb-10">
          <div>
            <h2 className="text-2xl font-semibold text-neutral-950 md:text-3xl">
              Trusted by thousands of customers
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600 md:text-base">
              See why people love booking their services with Zobliss.
            </p>
          </div>
          <div className="flex w-fit max-w-full flex-wrap items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-2 shadow-sm sm:rounded-full">
            <Star
              className="text-fe-primary size-4 fill-current"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-neutral-950">
              4.9/5 average rating
            </p>
            <span className="h-4 w-px bg-neutral-200" aria-hidden="true" />
            <p className="text-sm text-neutral-500">Based on 1,000+ reviews</p>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={goToPreviousGroup}
            disabled={isAtStart}
            className="absolute top-1/2 left-0 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950 shadow-sm transition hover:-translate-x-0.5 hover:border-neutral-300 disabled:pointer-events-none disabled:opacity-35 sm:-left-5 sm:flex"
            aria-label="Previous customer reviews"
          >
            <ChevronLeft className="size-5" />
          </button>

          <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 sm:hidden">
            {customerReviews.map((review) => (
              <div
                key={`${review.name}-${review.location}-mobile`}
                className="w-[min(300px,calc(100vw-88px))] shrink-0"
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>

          <div
            ref={viewportRef}
            className="relative hidden w-full overflow-hidden sm:block"
          >
            <div
              ref={trackRef}
              className="flex gap-6 transition-transform duration-[350ms] ease-out"
            >
              {renderedReviews.map((review) => (
                <div
                  key={`${review.name}-${review.location}-${review.renderedIndex}`}
                  className="min-w-0 shrink-0 basis-[var(--review-card-width,100%)]"
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={goToNextGroup}
            disabled={isAtEnd}
            className="absolute top-1/2 right-0 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950 shadow-sm transition hover:translate-x-0.5 hover:border-neutral-300 disabled:pointer-events-none disabled:opacity-35 sm:-right-5 sm:flex"
            aria-label="Next customer reviews"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
