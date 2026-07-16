"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import {
  cityNavigationCategories,
  cityNavigationCities,
} from "@/components/marketplace/city-navigation";

export function BrowseByCitySection() {
  return (
    <section className="bg-white px-5 py-14 md:px-8 md:py-18">
      <div className="mx-auto max-w-[1390px]">
        <div className="mb-8 flex flex-col gap-4 border-t border-neutral-200 pt-10 sm:flex-row sm:items-end sm:justify-between md:mb-10">
          <div>
            <h2 className="text-2xl font-semibold text-neutral-950 md:text-3xl">
              Browse by City
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600 md:text-base">
              Find salons, spas, barbers and beauty services in popular cities.
            </p>
          </div>
        </div>

        <div className="grid gap-x-10 gap-y-4 md:grid-cols-2 md:gap-y-10 lg:grid-cols-4">
          {cityNavigationCities.map((city) => (
            <details
              key={city.slug}
              open
              className="group border-b border-neutral-100 pb-4 md:border-b-0 md:pb-0"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-2 marker:hidden md:pointer-events-none">
                <Link
                  href={`/marketplace/city/${city.slug}`}
                  className="text-xl font-semibold text-neutral-950 hover:underline"
                >
                  {city.name}
                </Link>
                <ChevronDown className="size-4 text-neutral-500 transition group-open:rotate-180 md:hidden" />
              </summary>
              <nav
                className="mt-3 grid gap-2"
                aria-label={`${city.name} service categories`}
              >
                {cityNavigationCategories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/marketplace/city/${city.slug}/${category.slug}`}
                    className="text-base leading-6 text-neutral-600 transition hover:text-neutral-950 hover:underline"
                  >
                    {category.label} in {city.name}
                  </Link>
                ))}
              </nav>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
