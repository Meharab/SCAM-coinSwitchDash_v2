"use client";

import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

export function RatingRow({ rating, reviews, className }) {
  const numericRating = Number(rating);
  const numericReviews = Number(reviews);

  if (!numericRating || !numericReviews) {
    return null;
  }

  return (
    <div className={cn("flex items-center gap-1.5 text-sm", className)}>
      <Star className="fill-fe-primary text-fe-primary size-4" />
      <span className="font-medium text-neutral-950">
        {numericRating.toFixed(1)}
      </span>
      <span className="text-neutral-500">
        ({numericReviews.toLocaleString()})
      </span>
    </div>
  );
}
