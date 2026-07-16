"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

import { RatingRow } from "@/components/marketplace/RatingRow";
import { getLocationPublicUrl } from "@/components/marketplace/location-url";

export function SearchResultCard({ business, onMouseEnter, onMouseLeave }) {
  const services = business.services?.slice(0, 3) || [];
  const publicUrl = getLocationPublicUrl(business);
  const coverImage = business.coverImage || "/salon-hero.png";

  return (
    <article
      className="min-w-0"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Link href={publicUrl} className="group block">
        <div className="aspect-[1.78] overflow-hidden rounded-lg bg-neutral-100">
          <Image
            src={coverImage}
            alt={business.name}
            width={640}
            height={360}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={publicUrl}
            className="block truncate text-base font-semibold text-neutral-950"
          >
            {business.name}
          </Link>
          <p className="mt-1 truncate text-sm text-neutral-500">
            {[business.location, business.category].filter(Boolean).join(" · ")}
          </p>
        </div>
        <RatingRow
          rating={business.rating}
          reviews={business.reviews}
          className="shrink-0"
        />
      </div>

      {services.length ? (
        <div className="mt-4 space-y-2">
          {services.map((service) => {
            const option = service.service_options?.[0];

            return (
              <Link
                key={service.id}
                href={publicUrl}
                className="flex min-h-16 items-center justify-between gap-4 rounded-lg bg-neutral-50 px-4 transition hover:bg-neutral-100"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-neutral-950">
                    {service.name}
                  </span>
                  <span className="mt-1 block text-sm text-neutral-500">
                    {formatDuration(option?.total_duration)}
                  </span>
                </span>
                {option?.price ? (
                  <span className="shrink-0 text-sm font-semibold">
                    ${Number(option.price).toLocaleString()}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>
      ) : null}

      <Link
        href={publicUrl}
        className="text-fe-primary mt-4 inline-flex items-center gap-1 text-sm font-medium"
      >
        View matching services
        <ChevronDown className="size-4 -rotate-90" />
      </Link>
    </article>
  );
}

function formatDuration(minutes) {
  const numericMinutes = Number(minutes || 0);

  if (!numericMinutes) return "Duration varies";
  if (numericMinutes < 60) return `${numericMinutes} mins`;

  const hours = Math.floor(numericMinutes / 60);
  const remainingMinutes = numericMinutes % 60;

  if (!remainingMinutes) return `${hours} hr`;

  return `${hours} hr ${remainingMinutes} mins`;
}
