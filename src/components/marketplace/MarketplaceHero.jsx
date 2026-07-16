"use client";

import { SearchBox } from "./SearchBox";

export function MarketplaceHero({
  heroSearchRef,
  filters,
  onSelect,
  onSearch,
  marketplaceItems,
}) {
  return (
    <section className="relative overflow-visible border-b border-neutral-100 bg-[#efecea]">
      <div className="mx-auto max-w-[1390px] px-5 pt-16 pb-20 text-center md:px-8 md:pt-22 md:pb-24">
        <div className="font-display mx-auto max-w-7xl text-neutral-900">
          <h1 className="relative mx-auto inline-block text-4xl leading-[1.08] font-medium md:text-6xl xl:text-[64px] xl:leading-[1.12]">
            Book beauty & wellness services
            <span className="absolute -bottom-2 left-1/2 h-1 w-2/3 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#f3d673] to-[#ffc53d]" />
          </h1>
        </div>

        <p className="mx-auto mt-5 max-w-5xl text-base leading-7 text-pretty text-neutral-800 sm:text-xl">
          Discover and book beauty & wellness professionals near you.
        </p>

        <SearchBox
          mobileSummary
          showMobileSummaryControls={false}
          searchRef={heroSearchRef}
          filters={filters}
          onSelect={onSelect}
          onSearch={onSearch}
          marketplaceItems={marketplaceItems}
        />
      </div>
    </section>
  );
}
