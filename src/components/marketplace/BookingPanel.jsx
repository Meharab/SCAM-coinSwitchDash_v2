"use client";

import {
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  Star,
} from "lucide-react";
import React from "react";
import { usePathname, useRouter } from "next/navigation";

import { useBooking } from "@/app/tenant/(booking)/context/OnlineBookingContext";
import { Button } from "@/components/ui/button";
import {
  cn,
  formatCurrency,
  formatDisplayPrice,
  formatMinutes,
} from "@/lib/utils";

import { RatingRow } from "./RatingRow";

export function BookingPanel({
  selectedService,
  compact = false,
  displayName,
  address,
  reviewSummary: profileReviewSummary,
  businessHours = [],
  showProfileSummary = false,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { businessInfo, buildStepUrl, loadCommonUsers, selectedServices } =
    useBooking();
  const services = selectedServices?.length
    ? selectedServices
    : selectedService
      ? [selectedService]
      : [];
  const firstOption = services[0]?.service_options?.[0];
  const totalPrice = services.reduce(
    (total, service) =>
      total + Number(service?.service_options?.[0]?.price || 0),
    0,
  );
  const panelDisplayName =
    displayName ||
    businessInfo?.location_name ||
    businessInfo?.business_name ||
    "Location";
  const panelAddress = address || businessInfo?.address || "";
  const isBookingRoute = pathname.includes("/booking");
  const reviewSummary =
    profileReviewSummary ?? businessInfo?.review_summary ?? {};
  const hoursLabel = getTodayHoursLabel(
    businessHours.length ? businessHours : businessInfo?.business_hours,
  );
  const weeklyHours = getWeeklyHours(
    businessHours.length ? businessHours : businessInfo?.business_hours,
  );
  const directionsUrl = panelAddress
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(panelAddress)}`
    : "";

  const handleContinue = async () => {
    if (!isBookingRoute) {
      router.push(`${pathname.replace(/\/$/, "")}/booking?step=services`);
      return;
    }

    await loadCommonUsers();
    router.push(buildStepUrl("professional"));
  };

  if (!isBookingRoute) {
    return (
      <ProfileBookingPanel
        compact={compact}
        displayName={panelDisplayName}
        address={panelAddress}
        reviewSummary={reviewSummary}
        hoursLabel={hoursLabel}
        weeklyHours={weeklyHours}
        directionsUrl={directionsUrl}
        showProfileSummary={showProfileSummary}
        onBook={handleContinue}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm",
        compact && "rounded-none border-x-0 border-b-0",
      )}
    >
      <div
        className={cn(
          "space-y-5 overflow-y-auto p-5",
          isBookingRoute ? "max-h-[480px]" : "max-h-none",
        )}
      >
        <div className="flex flex-col rounded-lg transition">
          <p className="text-base font-semibold text-neutral-900">
            {panelDisplayName}
          </p>
          <p className="mt-1 line-clamp-1 text-sm text-neutral-600">
            {panelAddress}
          </p>
          <RatingRow
            rating={reviewSummary.rating}
            reviews={reviewSummary.reviews}
            className="mt-2 text-neutral-800"
          />
        </div>

        {!isBookingRoute ? null : (
          <div className="space-y-2 py-2">
            <div className="flex items-center gap-2 text-sm text-neutral-700">
              <CalendarDays className="size-4 shrink-0 text-neutral-500" />
              <span>Choose a date</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-neutral-700">
              <span className="mt-1 size-4 shrink-0 rounded-full border border-neutral-400" />
              <span>
                {firstOption?.total_duration
                  ? formatMinutes(firstOption.total_duration)
                  : "Select a service"}
              </span>
            </div>
          </div>
        )}

        {isBookingRoute && services.length ? (
          <div className="space-y-4">
            {services.map((service) => {
              const option = service?.service_options?.[0];

              return (
                <div key={service.id} className="flex justify-between gap-4">
                  <div>
                    <p className="text-base font-medium text-neutral-900">
                      {service.name}
                    </p>
                    <p className="text-sm text-neutral-600">
                      {option?.total_duration
                        ? `${formatMinutes(option.total_duration)} · with Any professional`
                        : "with Any professional"}
                    </p>
                  </div>
                  <p className="text-sm font-medium whitespace-nowrap text-neutral-900">
                    {formatDisplayPrice(option?.price, option?.price_type)}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="py-4 text-center text-sm text-neutral-600">
            No services selected
          </p>
        )}
      </div>

      {isBookingRoute ? <div className="border-t border-neutral-200" /> : null}

      {isBookingRoute ? (
        <div className="space-y-4 p-5">
          {isBookingRoute && services.length ? (
            <div className="flex justify-between text-lg font-medium text-neutral-900">
              <span>Total</span>
              <span>{formatCurrency(totalPrice)}</span>
            </div>
          ) : null}

          <Button
            disabled={isBookingRoute && !services.length}
            className="h-10 w-full md:h-11"
            onClick={handleContinue}
          >
            {isBookingRoute ? "Continue" : "Book now"}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function ProfileBookingPanel({
  compact,
  displayName,
  address,
  reviewSummary,
  hoursLabel,
  weeklyHours,
  directionsUrl,
  showProfileSummary,
  onBook,
}) {
  const [isHoursExpanded, setIsHoursExpanded] = React.useState(false);

  return (
    <div
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm",
        compact && "rounded-none border-x-0 border-b-0",
      )}
    >
      {showProfileSummary ? (
        <div className="p-8 pb-6">
          <p className="text-3xl font-semibold tracking-normal text-neutral-950">
            {displayName}
          </p>
          <BookingPanelRating
            rating={reviewSummary?.rating}
            reviews={reviewSummary?.reviews}
            className="mt-4"
          />
          <Button
            className="mt-5 h-12 w-full rounded-full text-base font-semibold"
            onClick={onBook}
          >
            Book now
          </Button>
        </div>
      ) : (
        <div className="p-5">
          <Button
            className="h-12 w-full rounded-full text-base font-semibold"
            onClick={onBook}
          >
            Book now
          </Button>
        </div>
      )}

      {(hoursLabel || address) && (
        <div className="border-t border-neutral-200 p-5">
          <div className="space-y-5 text-sm text-neutral-800">
            {hoursLabel ? (
              <div className="space-y-4">
                <button
                  type="button"
                  className="flex w-full items-center gap-2 text-left"
                  onClick={() => setIsHoursExpanded((current) => !current)}
                  aria-expanded={isHoursExpanded}
                >
                  <Clock className="size-5 shrink-0 text-neutral-950" />
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "font-medium",
                        hoursLabel.status === "Open"
                          ? "text-emerald-600"
                          : "text-neutral-950",
                      )}
                    >
                      {hoursLabel.status}
                    </span>{" "}
                    {hoursLabel.detail}
                  </span>
                  {isHoursExpanded ? (
                    <ChevronUp className="size-4 shrink-0 text-neutral-700" />
                  ) : (
                    <ChevronDown className="size-4 shrink-0 text-neutral-700" />
                  )}
                </button>

                {isHoursExpanded && weeklyHours.length ? (
                  <div className="space-y-3 pl-0">
                    {weeklyHours.map((row) => (
                      <div
                        key={row.day}
                        className={cn(
                          "grid grid-cols-[16px_minmax(0,1fr)_auto] items-center gap-3",
                          row.isToday && "font-semibold text-neutral-950",
                        )}
                      >
                        <span
                          className={cn(
                            "size-3 rounded-full",
                            row.isClosed ? "bg-neutral-300" : "bg-[#52C84D]",
                          )}
                        />
                        <span>{row.day}</span>
                        <span>{row.time}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}

            {address ? (
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-5 shrink-0 text-neutral-950" />
                <p className="leading-6">
                  {address}
                  {directionsUrl ? (
                    <>
                      {" "}
                      <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-fe-primary font-medium"
                      >
                        Get directions
                      </a>
                    </>
                  ) : null}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

function BookingPanelRating({ rating, reviews, className }) {
  const numericRating = Number(rating);
  const numericReviews = Number(reviews);

  if (!numericRating) {
    return null;
  }

  return (
    <div className={cn("flex items-center gap-2 text-lg", className)}>
      <span className="font-semibold text-neutral-950">
        {numericRating.toFixed(1)}
      </span>
      <div className="text-fe-primary flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={cn(
              "size-5",
              index < Math.round(numericRating)
                ? "fill-current"
                : "text-neutral-300",
            )}
          />
        ))}
      </div>
      {numericReviews ? (
        <span className="text-fe-primary font-medium">
          ({numericReviews.toLocaleString()})
        </span>
      ) : null}
    </div>
  );
}

function getTodayHoursLabel(hours = []) {
  if (!Array.isArray(hours) || !hours.length) {
    return null;
  }

  const todayIndex = new Date().getDay();
  const orderedIndex = todayIndex === 0 ? 6 : todayIndex - 1;
  const todayHours = hours[orderedIndex];

  if (!todayHours || todayHours.toLowerCase().includes("closed")) {
    return { status: "Closed", detail: "today" };
  }

  const [, ...timeParts] = todayHours.split(" - ");
  const endTime = timeParts[timeParts.length - 1];

  if (!endTime) {
    return null;
  }

  return {
    status: "Open",
    detail: `until ${endTime.toLowerCase()}`,
  };
}

function getWeeklyHours(hours = []) {
  if (!Array.isArray(hours) || !hours.length) {
    return [];
  }

  const todayIndex = new Date().getDay();
  const todayName = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ][todayIndex];

  return hours
    .map((row) => {
      if (!row) return null;

      const [day, ...timeParts] = row.split(" - ");
      const time = timeParts.join(" - ") || "Closed";

      return {
        day,
        time,
        isClosed: time.toLowerCase().includes("closed"),
        isToday: day === todayName,
      };
    })
    .filter(Boolean);
}
