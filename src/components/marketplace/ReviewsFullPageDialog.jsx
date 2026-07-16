"use client";

import React from "react";
import { ArrowLeft, Check, ShieldCheck, Star, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { fetchLocationReviews } from "@/app/marketplace/a/[slug]/actions/locationProfileActions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const SORT_OPTIONS = [
  { value: "latest", label: "Latest" },
  { value: "best", label: "Best" },
  { value: "worst", label: "Worst" },
];

const PER_PAGE = 8;

export function ReviewsFullPageDialog({
  publicId,
  summary,
  open,
  onOpenChange,
}) {
  const [sort, setSort] = React.useState("latest");
  const [ratingFilters, setRatingFilters] = React.useState([]);
  const [reviews, setReviews] = React.useState([]);
  const [reviewSummary, setReviewSummary] = React.useState(summary ?? {});
  const [page, setPage] = React.useState(1);
  const [hasMore, setHasMore] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isLoadingMore, setIsLoadingMore] = React.useState(false);
  const sentinelRef = React.useRef(null);
  const scrollRootRef = React.useRef(null);

  const loadReviews = React.useCallback(
    async ({ pageToLoad = 1, append = false } = {}) => {
      if (!publicId) return;

      if (append) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
      }

      const data = await fetchLocationReviews(publicId, {
        page: pageToLoad,
        per_page: PER_PAGE,
        sort,
        ratings: ratingFilters,
      });

      if (data) {
        setReviewSummary(data.summary ?? {});
        setReviews((current) =>
          append ? [...current, ...(data.reviews ?? [])] : (data.reviews ?? []),
        );
        setPage(data.pagination?.current_page ?? pageToLoad);
        setHasMore(Boolean(data.pagination?.has_more));
      }

      setIsLoading(false);
      setIsLoadingMore(false);
    },
    [publicId, ratingFilters, sort],
  );

  React.useEffect(() => {
    if (!open) return;

    setReviews([]);
    setPage(1);
    setHasMore(false);
    loadReviews({ pageToLoad: 1 });
  }, [loadReviews, open]);

  React.useEffect(() => {
    if (!open || !hasMore || isLoading || isLoadingMore) return;

    const sentinel = sentinelRef.current;
    const root = scrollRootRef.current;
    if (!sentinel || !root) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadReviews({ pageToLoad: page + 1, append: true });
        }
      },
      { root, rootMargin: "360px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, isLoading, isLoadingMore, loadReviews, open, page]);

  const toggleRating = (rating) => {
    setRatingFilters((current) =>
      current.includes(rating)
        ? current.filter((item) => item !== rating)
        : [...current, rating].sort((a, b) => b - a),
    );
  };

  const handleOpenChange = (nextOpen) => {
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-0 left-0 z-[90] flex h-dvh max-h-none w-screen max-w-none translate-x-0 translate-y-0 flex-col overflow-hidden border-0 bg-white p-0 shadow-none sm:rounded-none"
      >
        <DialogTitle className="sr-only">Reviews</DialogTitle>
        <div className="flex h-full flex-col bg-white">
          <ReviewsDialogHeader onClose={() => onOpenChange(false)} />

          <div
            ref={scrollRootRef}
            className="flex-1 overflow-y-auto overscroll-contain"
          >
            <div className="mx-auto grid max-w-7xl gap-8 px-4 pt-5 pb-14 sm:px-6 md:pt-10 lg:grid-cols-[minmax(0,1fr)_444px] lg:px-8">
              <main className="min-w-0 lg:pt-12">
                <div className="hidden lg:block">
                  <h2 className="text-4xl font-semibold text-neutral-950">
                    Reviews
                  </h2>
                </div>

                <div className="lg:hidden">
                  <ReviewsSummaryPanel
                    summary={reviewSummary}
                    ratingFilters={ratingFilters}
                    onToggleRating={toggleRating}
                  />
                </div>

                <ReviewsToolbar
                  summary={reviewSummary}
                  sort={sort}
                  onSortChange={setSort}
                />

                <div className="mt-6 space-y-10">
                  {isLoading ? (
                    <ReviewSkeletonList />
                  ) : reviews.length > 0 ? (
                    reviews.map((review) => (
                      <ReviewListItem key={review.id} review={review} />
                    ))
                  ) : (
                    <p className="rounded-xl border border-neutral-200 p-5 text-sm text-neutral-600">
                      No reviews match these filters.
                    </p>
                  )}

                  {isLoadingMore ? <ReviewSkeletonList count={3} /> : null}
                  <div ref={sentinelRef} className="h-8" />
                </div>
              </main>

              <aside className="hidden lg:block lg:pt-18">
                <div className="sticky top-8">
                  <ReviewsSummaryPanel
                    summary={reviewSummary}
                    ratingFilters={ratingFilters}
                    onToggleRating={toggleRating}
                  />
                </div>
              </aside>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function useReviewsQueryState() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isOpen = searchParams.get("reviews") === "true";

  const setOpen = React.useCallback(
    (open) => {
      const params = new URLSearchParams(searchParams.toString());

      if (open) {
        params.set("reviews", "true");
      } else {
        params.delete("reviews");
      }

      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  return [isOpen, setOpen];
}

function ReviewsDialogHeader({ onClose }) {
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-100 bg-white">
      <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onClose}
          className="flex size-12 items-center justify-center rounded-full border border-neutral-200 text-neutral-950 transition hover:border-neutral-300"
          aria-label="Back to location profile"
        >
          <ArrowLeft className="size-5" />
        </button>
        <p className="font-semibold text-neutral-950 lg:hidden">Reviews</p>
        <button
          type="button"
          onClick={onClose}
          className="flex size-12 items-center justify-center rounded-full border border-neutral-200 text-neutral-950 transition hover:border-neutral-300"
          aria-label="Close reviews"
        >
          <X className="size-5" />
        </button>
      </div>
    </header>
  );
}

function ReviewsToolbar({ summary, sort, onSortChange }) {
  return (
    <div className="mt-8 flex items-center justify-between border-b border-neutral-200 pb-4 lg:mt-10">
      <p className="text-base text-neutral-500">
        {Number(summary?.reviews || 0).toLocaleString()} reviews
      </p>
      <div className="flex items-center gap-3">
        <span className="text-sm text-neutral-500">Sort by</span>
        <Select value={sort} onValueChange={onSortChange}>
          <SelectTrigger className="h-10 min-w-28 rounded-full border-neutral-300 bg-white px-4">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="z-[100] rounded-xl border border-neutral-200 bg-white p-2 shadow-xl">
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <span className="flex w-full items-center justify-between gap-8">
                  {option.label}
                  {sort === option.value ? <Check className="size-4" /> : null}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

function ReviewsSummaryPanel({ summary, ratingFilters, onToggleRating }) {
  const counts = summary?.rating_counts ?? {};
  const total = Number(summary?.reviews || 0);

  return (
    <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
      <div className="p-5 sm:p-6">
        <StarRating rating={summary?.rating} size="lg" />
        <p className="mt-4 text-base text-neutral-950">
          <span className="font-semibold">
            {summary?.rating ? Number(summary.rating).toFixed(1) : "-"}
          </span>{" "}
          <span className="text-neutral-500">
            ({Number(summary?.reviews || 0).toLocaleString()})
          </span>
        </p>

        <p className="mt-6 font-semibold text-neutral-950">Filter by</p>
        <div className="mt-4 space-y-3">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = Number(counts[String(rating)] || 0);
            const percentage = total > 0 ? (count / total) * 100 : 0;

            return (
              <label
                key={rating}
                className="grid cursor-pointer grid-cols-[24px_20px_minmax(0,1fr)_42px] items-center gap-3"
              >
                <Checkbox
                  checked={ratingFilters.includes(rating)}
                  onCheckedChange={() => onToggleRating(rating)}
                  className="size-6 rounded-md border-neutral-300"
                />
                <span className="text-base text-neutral-950">{rating}</span>
                <span className="h-1 overflow-hidden rounded-full bg-neutral-100">
                  <span
                    className={cn(
                      "block h-full rounded-full bg-neutral-950",
                      getProgressWidthClass(percentage),
                    )}
                  />
                </span>
                <span className="text-right text-sm text-neutral-500">
                  {count.toLocaleString()}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="border-t border-neutral-200 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-neutral-950">
              Reviews you can trust
            </p>
            <p className="mt-1 text-sm leading-5 text-neutral-500">
              Ratings are from genuine customers after verified visits.
            </p>
          </div>
          <ShieldCheck className="text-fe-primary size-9 shrink-0" />
        </div>
      </div>
    </div>
  );
}

function getProgressWidthClass(percentage) {
  if (percentage >= 92) return "w-full";
  if (percentage >= 84) return "w-11/12";
  if (percentage >= 75) return "w-10/12";
  if (percentage >= 67) return "w-9/12";
  if (percentage >= 59) return "w-8/12";
  if (percentage >= 50) return "w-7/12";
  if (percentage >= 42) return "w-6/12";
  if (percentage >= 34) return "w-5/12";
  if (percentage >= 25) return "w-4/12";
  if (percentage >= 17) return "w-3/12";
  if (percentage >= 9) return "w-2/12";
  if (percentage > 0) return "w-1/12";

  return "w-0";
}

function ReviewListItem({ review }) {
  const initials = String(review.client_name || "Zobliss client")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="grid gap-4 sm:grid-cols-[56px_minmax(0,1fr)]">
      <div className="flex size-14 items-center justify-center overflow-hidden rounded-full bg-violet-50 text-lg font-semibold text-violet-600">
        {review.client_profile_image ? (
          <img
            src={review.client_profile_image}
            alt={review.client_name}
            className="h-full w-full object-cover"
          />
        ) : (
          initials || "Z"
        )}
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <p className="font-semibold text-neutral-950">
            {review.client_name || "Zobliss client"}
          </p>
          {review.created_at ? (
            <p className="text-sm text-neutral-500">
              {formatReviewDate(review.created_at)}
            </p>
          ) : null}
        </div>
        <StarRating rating={review.rating} className="mt-4" />
        {review.comment ? (
          <p className="mt-3 max-w-3xl text-base leading-7 text-neutral-950">
            {review.comment}
          </p>
        ) : null}
        {review.staff_names?.length ? (
          <p className="mt-3 text-sm text-neutral-500">
            With {review.staff_names.join(", ")}
          </p>
        ) : null}
      </div>
    </article>
  );
}

function ReviewSkeletonList({ count = 4 }) {
  return (
    <div className="space-y-10">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="grid gap-4 sm:grid-cols-[56px_minmax(0,1fr)]"
        >
          <Skeleton className="size-14 rounded-full bg-neutral-100" />
          <div className="space-y-3">
            <Skeleton className="h-4 w-36 rounded-full bg-neutral-100" />
            <Skeleton className="h-4 w-28 rounded-full bg-neutral-100" />
            <Skeleton className="h-5 w-full max-w-2xl rounded-full bg-neutral-100" />
            <Skeleton className="h-5 w-full max-w-xl rounded-full bg-neutral-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

function StarRating({ rating, size = "md", className }) {
  const filledStars = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  const starClassName = size === "lg" ? "size-8" : "size-4";

  if (!filledStars) {
    return null;
  }

  return (
    <div className={cn("text-fe-primary flex gap-1", className)}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            starClassName,
            index < filledStars ? "fill-current" : "text-neutral-300",
          )}
        />
      ))}
    </div>
  );
}

function formatReviewDate(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
