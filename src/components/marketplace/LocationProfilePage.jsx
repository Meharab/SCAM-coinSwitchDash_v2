"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Heart, Share2, Star } from "lucide-react";
import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";

import { useBooking } from "@/app/tenant/(booking)/context/OnlineBookingContext";
import { ServiceThumbnail } from "@/app/tenant/(booking)/steps/ServicesStep";
import { Button } from "@/components/ui/button";
import { CommonTabs, CommonTabsNav } from "@/components/ui/common-tabs";
import { cn, formatDisplayPrice, formatMinutes } from "@/lib/utils";
import useApi from "@/hooks/useApi";

import { BookingPanel } from "./BookingPanel";
import { BusinessProfileHeader } from "./BusinessProfileHeader";
import { HorizontalRail, VenueCard } from "./MarketplaceCards";
import { PhotoGallery } from "./PhotoGallery";
import { RatingRow } from "./RatingRow";
import {
  ReviewsFullPageDialog,
  useReviewsQueryState,
} from "./ReviewsFullPageDialog";
import { SectionHeader } from "./SectionHeader";

export function LocationProfilePage({ profile }) {
  const api = useApi();
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [reviewsDialogOpen, setReviewsDialogOpen] = useReviewsQueryState();
  const {
    categories,
    filteredServices,
    activeCategoryId,
    onCategorySelect,
    users,
    businessInfo,
  } = useBooking();
  const [profileFilters, setProfileFilters] = React.useState({
    treatment: "",
    location: "",
    time: "",
    date: null,
    searchType: "all",
  });
  const mobileStickySentinelRef = React.useRef(null);
  const [showMobileStickyHeader, setShowMobileStickyHeader] =
    React.useState(false);
  const [showBookingPanelSummary, setShowBookingPanelSummary] =
    React.useState(false);
  const [shareState, setShareState] = React.useState("idle");
  const [favoriteState, setFavoriteState] = React.useState(() => ({
    publicId: profile?.location?.public_id,
    isFavorite: Boolean(profile?.location?.is_favorite),
  }));
  const [isFavoriteLoading, setIsFavoriteLoading] = React.useState(false);

  const groupedServices = React.useMemo(() => {
    if (activeCategoryId !== "null") return null;

    const groups = {};
    filteredServices.forEach((service) => {
      const catId = service.category_id ?? "other";
      if (!groups[catId]) {
        groups[catId] = {
          name: service.category?.name ?? "Other",
          services: [],
        };
      }
      groups[catId].services.push(service);
    });

    return Object.values(groups);
  }, [filteredServices, activeCategoryId]);

  const business = profile?.business ?? {};
  const location = profile?.location ?? {};
  const reviewSummary =
    profile?.review_summary ?? businessInfo?.review_summary ?? {};
  const recentReviews = profile?.reviews ?? [];
  const nearbyVenues = profile?.nearby_venues ?? [];
  const displayName = location?.name || business?.name || "Location";
  const galleryImages = (location?.images ?? [])
    .map((image) => image?.url)
    .filter(Boolean);
  const photos =
    galleryImages.length > 0
      ? galleryImages
      : ["/salon-hero.png", "/industry-hair-salon.png", "/industry-spa.png"];
  const hours = businessInfo?.business_hours ?? [];
  const amenities = React.useMemo(() => {
    const standOut = location?.profile_stand_out;

    if (Array.isArray(standOut)) {
      return standOut.filter(Boolean);
    }

    if (typeof standOut === "string") {
      try {
        const parsed = JSON.parse(standOut);

        return Array.isArray(parsed)
          ? parsed.filter(Boolean)
          : Object.values(parsed ?? {})
              .flat()
              .filter(Boolean);
      } catch {
        return [];
      }
    }

    return Object.values(standOut ?? {})
      .flat()
      .filter(Boolean);
  }, [location?.profile_stand_out]);
  const mapsUrl = businessInfo?.address
    ? `https://www.google.com/maps?q=${encodeURIComponent(businessInfo.address)}&output=embed`
    : "";
  const bookingPath = `${pathname.replace(/\/$/, "")}/booking`;
  const shareUrl =
    typeof window === "undefined"
      ? location?.public_url || ""
      : `${window.location.origin}${pathname}`;
  const isFavorite =
    favoriteState.publicId === location?.public_id
      ? favoriteState.isFavorite
      : Boolean(location?.is_favorite);

  React.useEffect(() => {
    const node = mobileStickySentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const shouldShowStickyDetails = !entry.isIntersecting;
        setShowMobileStickyHeader(shouldShowStickyDetails);
        setShowBookingPanelSummary(shouldShowStickyDetails);
      },
      { threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleBookService = (service) => {
    const firstOptionId = service?.service_options?.[0]?.id;
    const params = new URLSearchParams();
    params.set("step", "services");

    if (firstOptionId) {
      params.set("services", String(firstOptionId));
    }

    router.push(`${bookingPath}?${params.toString()}`);
  };

  const handleSearchSelect = (key, value) => {
    setProfileFilters((current) => ({ ...current, [key]: value }));
  };

  const handleSearch = (searchFilters = profileFilters) => {
    const params = new URLSearchParams();
    params.set("type", searchFilters.searchType || "all");

    if (searchFilters.treatment) params.set("query", searchFilters.treatment);
    if (searchFilters.location) params.set("location", searchFilters.location);
    if (searchFilters.time) params.set("time", searchFilters.time);
    if (searchFilters.date) {
      params.set("date", searchFilters.date.toISOString());
    }

    router.push(`/marketplace/search?${params.toString()}`);
  };

  const handleShare = async () => {
    const shareData = {
      title: displayName,
      text: businessInfo?.address
        ? `Book ${displayName} at ${businessInfo.address} on Zobliss.`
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

  const handleFavoriteToggle = async () => {
    if (status === "loading" || isFavoriteLoading) return;

    if (status !== "authenticated" || session?.role !== "client") {
      const callbackUrl = `${pathname}${typeof window !== "undefined" ? window.location.search : ""}`;
      router.push(
        `/login/client?redirectTo=${encodeURIComponent(callbackUrl)}`,
      );
      return;
    }

    if (!location?.public_id) return;

    const nextFavorite = !isFavorite;
    setFavoriteState({
      publicId: location.public_id,
      isFavorite: nextFavorite,
    });
    setIsFavoriteLoading(true);

    const request = nextFavorite
      ? api.post(`/api/client-hub/favorites/${location.public_id}`)
      : api.del(`/api/client-hub/favorites/${location.public_id}`);
    const { data, error } = await request;

    if (error) {
      setFavoriteState({
        publicId: location.public_id,
        isFavorite: !nextFavorite,
      });
      setIsFavoriteLoading(false);
      return;
    }

    setFavoriteState({
      publicId: location.public_id,
      isFavorite: Boolean(data?.data?.is_favorite),
    });
    toast.success(
      data?.message ||
        (nextFavorite ? "Added to favorites" : "Removed from favorites"),
    );
    setIsFavoriteLoading(false);
  };

  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <BusinessProfileHeader
        filters={profileFilters}
        onSelect={handleSearchSelect}
        onSearch={handleSearch}
        business={business}
        location={location}
        businessInfo={businessInfo}
        isFavorite={isFavorite}
        isFavoriteLoading={isFavoriteLoading}
        onFavoriteToggle={handleFavoriteToggle}
      />
      <div ref={mobileStickySentinelRef} className="h-px" />

      <ProfileSectionTabs
        displayName={displayName}
        showMobileHeader={showMobileStickyHeader}
        shareState={shareState}
        onShare={handleShare}
        isFavorite={isFavorite}
        isFavoriteLoading={isFavoriteLoading}
        onFavoriteToggle={handleFavoriteToggle}
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:px-8">
        <div className="min-w-0 space-y-12">
          <section id="services" className="scroll-mt-24">
            <ProfileServicesList
              categories={categories}
              filteredServices={filteredServices}
              groupedServices={groupedServices}
              activeCategoryId={activeCategoryId}
              onCategorySelect={onCategorySelect}
              onBookService={handleBookService}
            />
          </section>

          <section id="team" className="scroll-mt-24">
            <SectionHeader eyebrow="Choose who you book with" title="Team" />
            <div className="grid gap-3 sm:grid-cols-3">
              {users
                .filter((member) => member.id)
                .map((member) => (
                  <button
                    key={member.id}
                    className="min-h-32 rounded-2xl border border-neutral-200 p-4 text-left transition hover:border-neutral-300 hover:bg-neutral-50"
                  >
                    <div className="flex size-12 items-center justify-center rounded-full bg-neutral-950 text-base font-medium text-white">
                      {[member.first_name, member.last_name]
                        .filter(Boolean)
                        .map((part) => part[0])
                        .join("")}
                    </div>
                    <p className="mt-3 font-medium text-neutral-950">
                      {[member.first_name, member.last_name]
                        .filter(Boolean)
                        .join(" ")}
                    </p>
                    <p className="text-sm text-neutral-500">Professional</p>
                    <RatingRow
                      rating={member.rating}
                      reviews={member.reviews}
                      className="mt-2"
                    />
                  </button>
                ))}
            </div>
          </section>

          <section id="photos" className="scroll-mt-24">
            <SectionHeader eyebrow="Venue gallery" title="Photos" />
            <PhotoGallery images={photos} title={displayName} />
          </section>

          <section id="reviews" className="scroll-mt-24">
            <SectionHeader eyebrow="Verified reviews" title="Reviews" />
            {reviewSummary?.reviews ? (
              <div className="rounded-xl border border-neutral-200 p-5 md:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-end gap-3">
                    <p className="text-5xl font-medium">
                      {Number(reviewSummary.rating).toFixed(1)}
                    </p>
                    <div className="pb-1">
                      <StarRating rating={reviewSummary.rating} />
                      <p className="text-sm text-neutral-500">
                        Based on{" "}
                        {Number(reviewSummary.reviews).toLocaleString()}{" "}
                        {Number(reviewSummary.reviews) === 1
                          ? "review"
                          : "reviews"}
                      </p>
                    </div>
                  </div>
                  {Number(reviewSummary.reviews) > recentReviews.length ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setReviewsDialogOpen(true)}
                      className="self-start rounded-full sm:self-auto"
                    >
                      See all reviews
                    </Button>
                  ) : null}
                </div>
              </div>
            ) : (
              <p className="rounded-xl border border-neutral-200 p-5 text-sm text-neutral-600">
                No reviews yet.
              </p>
            )}

            {recentReviews.length > 0 ? (
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {recentReviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-xl border border-neutral-200 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium text-neutral-950">
                          {review.client_name || "Zobliss client"}
                        </p>
                        {review.created_at ? (
                          <p className="text-sm text-neutral-500">
                            {formatReviewDate(review.created_at)}
                          </p>
                        ) : null}
                      </div>
                      <StarRating rating={review.rating} size="sm" />
                    </div>
                    {review.comment ? (
                      <p className="mt-3 line-clamp-4 text-sm leading-6 text-neutral-700">
                        {review.comment}
                      </p>
                    ) : null}
                    {review.staff_names?.length ? (
                      <p className="mt-3 text-xs text-neutral-500">
                        With {review.staff_names.join(", ")}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : null}
          </section>

          <section id="about" className="scroll-mt-24">
            <SectionHeader title="About" />
            <p className="max-w-3xl leading-7 text-neutral-700">
              {location?.venue_description ||
                `${displayName} offers online booking through Zobliss.`}
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <p className="mb-3 font-medium text-neutral-950">
                  Opening hours
                </p>
                <div className="space-y-2">
                  {hours.map((row) => {
                    const [day, ...timeParts] = row.split(" - ");
                    const time = timeParts.join(" - ");

                    return (
                      <div key={row} className="flex justify-between text-sm">
                        <span className="text-neutral-500">{day}</span>
                        <span className="text-neutral-800">
                          {time || "Closed"}
                        </span>
                      </div>
                    );
                  })}
                  {hours.length === 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-500">Hours</span>
                      <span className="text-neutral-800">Contact venue</span>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <p className="mb-3 font-medium text-neutral-950">Amenities</p>
                <div className="flex flex-wrap gap-2">
                  {amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-full bg-neutral-100 px-3 py-2 text-sm text-neutral-700"
                    >
                      {amenity}
                    </span>
                  ))}
                  {amenities.length === 0 && (
                    <span className="rounded-full bg-neutral-100 px-3 py-2 text-sm text-neutral-700">
                      Online booking
                    </span>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section id="location" className="scroll-mt-24">
            <SectionHeader title="Location" />
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
              {mapsUrl ? (
                <iframe
                  title={`${displayName} location map`}
                  src={mapsUrl}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-72 items-center justify-center bg-neutral-100 text-sm text-neutral-600">
                  Location map unavailable
                </div>
              )}
              {businessInfo?.address ? (
                <div className="border-t border-neutral-200 p-4 text-sm text-neutral-700">
                  {businessInfo.address}
                </div>
              ) : null}
            </div>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <BookingPanel
              displayName={displayName}
              address={businessInfo?.address || location?.full_address}
              reviewSummary={reviewSummary}
              businessHours={hours}
              showProfileSummary={showBookingPanelSummary}
            />
          </div>
        </aside>
      </div>

      {nearbyVenues.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <HorizontalRail title="Venues nearby">
            {nearbyVenues.map((venue) => (
              <VenueCard key={venue.id} business={venue} />
            ))}
          </HorizontalRail>
        </section>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white p-3 shadow-[0_-8px_24px_rgba(15,15,15,0.08)] lg:hidden">
        <Button
          className="bg-fe-primary min-h-12 w-full rounded-xl text-white hover:ring-orange-100"
          onClick={() => router.push(`${bookingPath}?step=services`)}
        >
          Book now
        </Button>
      </div>

      <ReviewsFullPageDialog
        publicId={location?.public_id}
        summary={reviewSummary}
        open={reviewsDialogOpen}
        onOpenChange={setReviewsDialogOpen}
      />
    </main>
  );
}

function StarRating({ rating, size = "md" }) {
  const filledStars = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  const starClassName = size === "sm" ? "size-4" : "size-5";

  if (!filledStars) {
    return null;
  }

  return (
    <div className="text-fe-primary flex">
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
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function ProfileServicesList({
  categories,
  filteredServices,
  groupedServices,
  activeCategoryId,
  onCategorySelect,
  onBookService,
}) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-semibold text-neutral-950 md:text-3xl">
        Services
      </h2>

      <CommonTabs value={activeCategoryId} onValueChange={onCategorySelect}>
        <CommonTabsNav
          tabs={categories.map((category) => ({
            value: category.id === null ? "null" : String(category.id ?? ""),
            label: category.name,
          }))}
        />
      </CommonTabs>

      {groupedServices ? (
        <div className="flex flex-col gap-8">
          {groupedServices.map((group) => (
            <div key={group.name} className="flex flex-col gap-3">
              <h3 className="text-lg font-medium text-neutral-950">
                {group.name}
              </h3>
              {group.services.map((service) => (
                <ProfileServiceCard
                  key={service.id}
                  service={service}
                  onBook={() => onBookService(service)}
                />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredServices.map((service) => (
            <ProfileServiceCard
              key={service.id}
              service={service}
              onBook={() => onBookService(service)}
            />
          ))}

          {filteredServices.length === 0 && (
            <p className="py-16 text-center text-sm text-neutral-600">
              No services available in this category.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function ProfileServiceCard({ service, onBook }) {
  const options = service?.service_options ?? [];
  const firstOption = options[0];
  const minPrice = options.length
    ? Math.min(...options.map((option) => Number(option.price ?? 0)))
    : null;

  return (
    <div className="flex items-center gap-4 rounded-xl border border-neutral-200 bg-white px-5 py-4">
      <ServiceThumbnail service={service} />

      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-medium text-neutral-950">
          {service.name}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-neutral-600">
          {firstOption?.total_duration ? (
            <span>{formatMinutes(firstOption.total_duration)}</span>
          ) : null}
          {firstOption?.total_duration && minPrice !== null ? (
            <span className="text-neutral-300">·</span>
          ) : null}
          {minPrice !== null ? (
            <span className="font-medium text-neutral-800">
              {formatDisplayPrice(minPrice, firstOption?.price_type)}
            </span>
          ) : null}
        </div>
        {options.length > 1 ? (
          <span className="mt-2 inline-flex rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700">
            {options.length} options
          </span>
        ) : service.description ? (
          <p className="mt-1 line-clamp-1 text-sm text-neutral-600">
            {service.description}
          </p>
        ) : null}
      </div>

      <Button type="button" variant="outline" onClick={onBook}>
        Book
      </Button>
    </div>
  );
}

function ProfileSectionTabs({
  displayName,
  showMobileHeader = false,
  shareState = "idle",
  onShare,
  isFavorite = false,
  isFavoriteLoading = false,
  onFavoriteToggle,
}) {
  const tabs = [
    ["#services", "Services"],
    ["#photos", "Photos"],
    ["#team", "Team"],
    ["#reviews", "Reviews"],
    ["#about", "About"],
    ["#location", "Location"],
  ];

  return (
    <div className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
      {showMobileHeader ? (
        <div className="flex min-h-14 items-center gap-3 border-b border-neutral-100 px-4 md:hidden">
          <Link
            href="/marketplace"
            aria-label="Go to home page"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white"
          >
            <ArrowLeft className="size-4" />
          </Link>
          <p className="min-w-0 flex-1 truncate text-base font-semibold text-neutral-950">
            {displayName}
          </p>
          <button
            type="button"
            onClick={onShare}
            className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white"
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
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white"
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
      ) : null}
      <nav className="no-scrollbar mx-auto flex max-w-7xl gap-7 overflow-x-auto px-4 sm:px-6 lg:px-8">
        {tabs.map(([href, label], index) => (
          <a
            key={href}
            href={href}
            className={cn(
              "flex min-h-12 shrink-0 items-center border-b-2 text-sm font-semibold",
              index === 0
                ? "border-neutral-950 text-neutral-950"
                : "border-transparent text-neutral-700",
            )}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
