"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Heart, Share2 } from "lucide-react";

import { ZoblissLogo } from "@/components/icons/common";
import { cn } from "@/lib/utils";

import { MarketplaceAccountMenu } from "./MarketplaceAccountMenu";
import { RatingRow } from "./RatingRow";
import { SearchBox } from "./SearchBox";

export function BusinessProfileHeader({
  filters,
  onSelect,
  onSearch,
  business,
  location,
  businessInfo,
  isFavorite = false,
  isFavoriteLoading = false,
  onFavoriteToggle,
}) {
  const [shareState, setShareState] = React.useState("idle");
  const displayName = location?.name || business?.name || "Location";
  const city = location?.city || "";
  const speciality = location?.preference?.speciality;
  const category = Array.isArray(speciality)
    ? speciality[0] || "Beauty"
    : speciality || "Beauty";
  const address = businessInfo?.address || location?.full_address || "";
  const reviewSummary = businessInfo?.review_summary ?? {};
  const directionsQuery =
    location?.latitude && location?.longitude
      ? `${location.latitude},${location.longitude}`
      : address || city || displayName;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(directionsQuery)}`;
  const shareUrl =
    typeof window === "undefined"
      ? location?.public_url || ""
      : `${window.location.origin}${window.location.pathname}`;

  const handleShare = async () => {
    const shareData = {
      title: displayName,
      text: address
        ? `Book ${displayName} at ${address} on Zobliss.`
        : `Book ${displayName} on Zobliss.`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      await navigator.clipboard.writeText(shareUrl);
      setShareState("copied");
      window.setTimeout(() => setShareState("idle"), 1800);
    } catch (error) {
      if (error?.name === "AbortError") return;
      setShareState("error");
      window.setTimeout(() => setShareState("idle"), 1800);
    }
  };

  return (
    <>
      <header className="relative inset-x-0 top-0 z-[70] hidden w-full bg-white transition-all md:block">
        <div className="pointer-events-none absolute inset-0 top-7 block rounded-[26px] border-b border-neutral-100 bg-white/75 backdrop-blur-lg transition-all duration-200" />
        <div className="relative mx-1.5 max-w-7xl rounded-[26px] bg-white px-3 md:mx-auto md:w-full lg:px-4 lg:py-2">
          <div className="grid min-h-14 grid-cols-[1fr_auto_1fr] items-center gap-4">
            <Link
              href="/marketplace"
              className="flex items-center"
              aria-label="Zobliss marketplace"
            >
              <ZoblissLogo className="h-auto w-38" />
            </Link>

            <div className="hidden justify-self-center md:block">
              <SearchBox
                compact
                filters={filters}
                onSelect={onSelect}
                onSearch={onSearch}
              />
            </div>

            <div className="flex justify-end md:col-start-3">
              <MarketplaceAccountMenu className="md:flex" />
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-0 pb-7 sm:px-6 md:pt-7 lg:px-8">
          <div className="pb-6">
            <div className="flex min-h-14 items-center justify-between gap-3 md:hidden">
              <Link
                href="/marketplace"
                aria-label="Go to home page"
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950"
              >
                <ArrowLeft className="size-5" />
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="relative flex size-10 items-center justify-center rounded-full border border-neutral-200 bg-white"
                  aria-label={`Share ${displayName}`}
                >
                  <Share2 className="size-4" />
                  {shareState !== "idle" ? (
                    <span className="absolute top-[calc(100%+8px)] right-0 rounded-full bg-neutral-950 px-3 py-1 text-xs font-medium whitespace-nowrap text-white">
                      {shareState === "copied" ? "Copied" : "Unable to copy"}
                    </span>
                  ) : null}
                </button>
                <button
                  type="button"
                  onClick={onFavoriteToggle}
                  disabled={isFavoriteLoading}
                  className="flex size-10 items-center justify-center rounded-full border border-neutral-200 bg-white"
                  aria-label={`${isFavorite ? "Unsave" : "Save"} ${displayName}`}
                  aria-pressed={isFavorite}
                >
                  <Heart
                    className={cn(
                      "size-4",
                      isFavorite && "fill-rose-600 text-rose-600",
                    )}
                  />
                </button>
              </div>
            </div>
            <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-neutral-500">
              <Link href="/marketplace" className="hover:text-neutral-950">
                Marketplace
              </Link>
              <span>·</span>
              <span>{category}</span>
              <span>·</span>
              <span>{city || "Marketplace"}</span>
              <span>·</span>
              <span>{displayName}</span>
            </div>

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-4xl font-semibold tracking-normal text-neutral-950 sm:text-5xl">
                  {displayName}
                </h1>
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-base text-neutral-600">
                  <RatingRow
                    rating={reviewSummary.rating}
                    reviews={reviewSummary.reviews}
                    className="text-base"
                  />
                  {reviewSummary.reviews ? (
                    <>
                      <Link
                        href="#reviews"
                        className="text-fe-primary font-medium"
                      >
                        Reviews
                      </Link>
                      <span>·</span>
                    </>
                  ) : null}
                  <span>{address || city}</span>
                  <Link
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fe-primary font-medium"
                  >
                    Get directions
                  </Link>
                </div>
              </div>

              <div className="hidden gap-3 md:flex">
                <button
                  type="button"
                  onClick={handleShare}
                  className="relative flex size-12 items-center justify-center rounded-full border border-neutral-200 transition hover:border-neutral-300"
                  aria-label={`Share ${displayName}`}
                >
                  <ArrowRight className="size-5 -rotate-45" />
                  {shareState !== "idle" ? (
                    <span className="absolute top-[calc(100%+8px)] right-0 rounded-full bg-neutral-950 px-3 py-1 text-xs font-medium whitespace-nowrap text-white">
                      {shareState === "copied" ? "Copied" : "Unable to copy"}
                    </span>
                  ) : null}
                </button>
                <button
                  type="button"
                  onClick={onFavoriteToggle}
                  disabled={isFavoriteLoading}
                  className="flex size-12 items-center justify-center rounded-full border border-neutral-200 transition hover:border-neutral-300"
                  aria-label={`${isFavorite ? "Unsave" : "Save"} ${displayName}`}
                  aria-pressed={isFavorite}
                >
                  <Heart
                    className={cn(
                      "size-5",
                      isFavorite && "fill-rose-600 text-rose-600",
                    )}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
