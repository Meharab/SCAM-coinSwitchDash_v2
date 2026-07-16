"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { BookAgainCard, HorizontalRail, VenueCard } from "./MarketplaceCards";
import { MarketplaceHeader } from "./MarketplaceHeader";
import { MarketplaceHero } from "./MarketplaceHero";
import { BrowseByCitySection } from "@/components/sections/BrowseByCitySection";
import { CustomerReviewsSection } from "@/components/sections/CustomerReviewsSection";
import { ForBusinessSection } from "@/components/sections/ForBusinessSection";
import { ZoblissHighlightsSection } from "@/components/sections/ZoblissHighlightsSection";

const normalizeSection = (section) => (Array.isArray(section) ? section : []);

const uniqueVenues = (sections) => {
  const venuesById = new Map();

  Object.values(sections).forEach((section) => {
    section.forEach((venue) => {
      venuesById.set(venue.id, venue);
    });
  });

  return Array.from(venuesById.values());
};

export function MarketplacePage({ initialHomeData }) {
  const router = useRouter();
  const [showCompactSearch, setShowCompactSearch] = React.useState(false);
  const [filters, setFilters] = React.useState({
    treatment: "",
    location: "",
    time: "",
    date: null,
    searchType: "all",
    addressName: "",
    placeId: "",
    searchPlaceId: "",
    latitude: "",
    longitude: "",
    useCurrentLocation: false,
  });
  const [appliedFilters, setAppliedFilters] = React.useState(filters);
  const heroSearchRef = React.useRef(null);

  React.useEffect(() => {
    const node = heroSearchRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowCompactSearch(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "-92px 0px 0px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleFilterSelect = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const handleSearch = (searchFilters = filters) => {
    setAppliedFilters(searchFilters);

    const params = new URLSearchParams();
    params.set("type", searchFilters.searchType || "all");

    if (searchFilters.treatment) params.set("query", searchFilters.treatment);
    if (searchFilters.location) {
      params.set(
        "address-name",
        searchFilters.addressName || searchFilters.location,
      );
    }
    if (searchFilters.useCurrentLocation) {
      params.set("current-location", "1");
    }
    if (searchFilters.latitude && searchFilters.longitude) {
      params.set("latitude", searchFilters.latitude);
      params.set("longitude", searchFilters.longitude);
    }
    if (searchFilters.placeId) {
      params.set("place-id", searchFilters.placeId);
      params.set(
        "search-place-id",
        searchFilters.searchPlaceId || searchFilters.placeId,
      );
    }
    if (searchFilters.time) params.set("time", searchFilters.time);
    if (searchFilters.date) {
      params.set("date", searchFilters.date.toISOString());
    }

    router.push(`/marketplace/search?${params.toString()}`);
  };

  const sections = React.useMemo(() => {
    const apiSections = initialHomeData?.sections ?? {};

    return {
      book_again: normalizeSection(apiSections.book_again),
      new_to_zobliss:
        normalizeSection(apiSections.new_to_zobliss).length > 0
          ? apiSections.new_to_zobliss
          : [],
      trending:
        normalizeSection(apiSections.trending).length > 0
          ? apiSections.trending
          : [],
    };
  }, [initialHomeData]);

  const filterBusinesses = React.useCallback(
    (businesses) => {
      const filtered = businesses.filter((business) => {
        const searchableText = [
          business.name,
          business.business_name,
          business.location_name,
          business.category,
          business.servicePreview,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        const treatmentMatches =
          !appliedFilters.treatment ||
          searchableText.includes(appliedFilters.treatment.toLowerCase());
        const locationMatches =
          !appliedFilters.location ||
          [
            business.location,
            business.city,
            business.state,
            business.address_one,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
            .includes(appliedFilters.location.toLowerCase());
        const timeMatches =
          !appliedFilters.time ||
          business.nextAvailable
            ?.toLowerCase()
            .includes(appliedFilters.time.toLowerCase().split(" ")[0]);

        return treatmentMatches && locationMatches && timeMatches;
      });

      return filtered.length > 0 ? filtered : businesses;
    },
    [appliedFilters],
  );

  const bookAgain = filterBusinesses(sections.book_again);
  const newToZobliss = filterBusinesses(sections.new_to_zobliss);
  const trending = filterBusinesses(sections.trending);
  const marketplaceItems = React.useMemo(
    () => uniqueVenues(sections),
    [sections],
  );

  return (
    <>
      <main className="min-h-screen bg-white text-neutral-950">
        <MarketplaceHeader
          showCompactSearch={showCompactSearch}
          filters={filters}
          onSelect={handleFilterSelect}
          onSearch={handleSearch}
          marketplaceItems={marketplaceItems}
          mobileMenu
        />

        <MarketplaceHero
          heroSearchRef={heroSearchRef}
          filters={filters}
          onSelect={handleFilterSelect}
          onSearch={handleSearch}
          marketplaceItems={marketplaceItems}
        />

        <div
          id="new-trending"
          className="mx-auto max-w-[1390px] space-y-16 px-5 py-14 md:px-8 md:py-20"
        >
          {bookAgain.length > 0 && (
            <HorizontalRail
              title="Book again"
              itemClassName="min-w-[320px] md:min-w-[326px]"
            >
              {bookAgain.map((business) => (
                <BookAgainCard key={business.id} business={business} />
              ))}
            </HorizontalRail>
          )}

          <HorizontalRail title="New to Zobliss">
            {newToZobliss.map((business) => (
              <VenueCard key={business.id} business={business} />
            ))}
          </HorizontalRail>

          <HorizontalRail title="Trending">
            {trending.map((business) => (
              <VenueCard key={business.id} business={business} />
            ))}
          </HorizontalRail>
        </div>

        <ForBusinessSection />

        <BrowseByCitySection />

        <div id="reviews">
          <CustomerReviewsSection />
        </div>

        <ZoblissHighlightsSection />
      </main>
    </>
  );
}
