"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Grid3X3,
  Map as MapIcon,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { format, isSameDay } from "date-fns";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import GoogleAddressSearch from "@/components/ui/GoogleAddressSearch";
import { MyDatePicker } from "@/components/ui/MyDatePicker";
import { cn } from "@/lib/utils";

const treatmentItems = [
  { label: "All treatments", type: "all" },
  { label: "Hair & styling", type: "treatments" },
  { label: "Nails", type: "treatments" },
  { label: "Hair removal", type: "treatments" },
  { label: "Eyebrows & eyelashes", type: "treatments" },
  { label: "Facials & skincare", type: "treatments" },
  { label: "Massage", type: "treatments" },
  { label: "Spa", type: "treatments" },
  { label: "Barber", type: "treatments" },
  { label: "Medspa", type: "treatments" },
  {
    label: "Luma House Salon",
    description: "Hair salon · SoHo, New York",
    distance: "0.4 mi",
    type: "venues",
  },
  {
    label: "Noir Nail Bar",
    description: "Nail studio · Flatiron, New York",
    distance: "0.8 mi",
    type: "venues",
  },
];

const treatmentTabs = [
  { label: "All", value: "all" },
  { label: "Treatments", value: "treatments", count: "99+" },
  { label: "Venues", value: "venues", count: "24" },
];

const normalizeTreatmentTab = (value) =>
  treatmentTabs.some((tab) => tab.value === value) ? value : "all";

const getTomorrow = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date;
};

const formatDateLabel = (date) => {
  if (!date) return "";
  const today = new Date();
  const tomorrow = getTomorrow();

  if (isSameDay(date, today)) return "Today";
  if (isSameDay(date, tomorrow)) return "Tomorrow";

  return format(date, "EEE, d MMM");
};

function SearchDropdown({
  activePanel,
  filters,
  treatmentItems,
  treatmentTab,
  onTreatmentTabChange,
  onSelect,
  onDateSelect,
  onCurrentLocationSelect,
  locatingCurrentLocation,
}) {
  if (!activePanel) return null;

  if (activePanel === "treatment") {
    const query = filters.treatment?.trim().toLowerCase();
    const filteredItems = treatmentItems.filter((item) => {
      const tabMatches = treatmentTab === "all" || item.type === treatmentTab;
      const queryMatches =
        !query ||
        item.label.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query);

      return tabMatches && queryMatches;
    });

    return (
      <div className="absolute top-[calc(100%+8px)] left-0 z-[80] max-h-[430px] w-full overflow-y-auto rounded-[28px] bg-white p-7 text-left shadow-[0_24px_70px_rgba(15,15,15,0.16)] md:w-[600px]">
        <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
          {treatmentTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => onTreatmentTabChange(tab.value)}
              className={cn(
                "flex min-h-9 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium",
                treatmentTab === tab.value
                  ? "border-fe-primary text-fe-primary"
                  : "border-neutral-300 text-neutral-800",
              )}
            >
              {tab.label}
              {tab.count ? (
                <span className="rounded-full bg-neutral-100 px-1.5 text-xs text-neutral-500">
                  {tab.count}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        <p className="mb-3 text-base font-semibold text-neutral-950">
          {treatmentTabs.find((tab) => tab.value === treatmentTab)?.label}
        </p>
        <div className="space-y-2">
          {filteredItems.map((item, index) => (
            <button
              key={`${item.type}-${item.id || item.label}-${index}`}
              type="button"
              onClick={() =>
                onSelect(
                  "treatment",
                  item.label === "All treatments" ? "" : item.label,
                )
              }
              className={cn(
                "flex min-h-14 w-full items-center gap-4 rounded-2xl px-2 text-left transition hover:bg-neutral-50",
                filters.treatment === item.label && "bg-orange-50",
              )}
            >
              <span className="text-fe-primary flex size-10 items-center justify-center rounded-xl border border-neutral-200">
                {item.type === "venues" ? (
                  <MapPin className="size-4" />
                ) : (
                  <Grid3X3 className="size-4" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-neutral-950">
                  {item.label}
                </span>
                {item.description ? (
                  <span className="block truncate text-xs text-neutral-500">
                    {item.description}
                  </span>
                ) : null}
              </span>
              {item.distance ? (
                <span className="text-sm text-neutral-500">
                  {item.distance}
                </span>
              ) : null}
            </button>
          ))}
          {!filteredItems.length ? (
            <p className="px-2 py-5 text-sm text-neutral-500">
              No matches found.
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  if (activePanel === "location") {
    const query = filters.location?.trim();

    if (query) return null;

    return (
      <div className="absolute top-[calc(100%+8px)] left-0 z-[80] w-full rounded-[28px] bg-white p-5 text-left shadow-[0_24px_70px_rgba(15,15,15,0.16)] md:left-[32%] md:w-[430px]">
        <button
          type="button"
          onClick={onCurrentLocationSelect}
          className="flex min-h-12 w-full items-center gap-4 rounded-2xl px-2 text-left transition hover:bg-neutral-50"
        >
          <span className="text-fe-primary flex size-10 items-center justify-center rounded-full bg-neutral-100">
            <MapPin className="size-4" />
          </span>
          <span className="font-medium text-neutral-950">
            {locatingCurrentLocation
              ? "Finding your location..."
              : "Current location"}
          </span>
        </button>
      </div>
    );
  }

  const today = new Date();
  const tomorrow = getTomorrow();

  return (
    <div className="absolute top-[calc(100%+8px)] right-0 z-[80] w-full rounded-[28px] bg-white p-7 text-left shadow-[0_24px_70px_rgba(15,15,15,0.16)] md:w-[430px]">
      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        {[
          { label: "Today", date: today },
          { label: "Tomorrow", date: tomorrow },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onDateSelect(item.date)}
            className={cn(
              "min-h-20 rounded-xl border border-neutral-200 p-4 text-left transition hover:border-neutral-300",
              filters.date &&
                isSameDay(filters.date, item.date) &&
                "border-fe-primary bg-orange-50",
            )}
          >
            <span className="block font-semibold text-neutral-950">
              {item.label}
            </span>
            <span className="mt-1 block text-sm text-neutral-500">
              {format(item.date, "EEE, d MMM")}
            </span>
          </button>
        ))}
      </div>
      <MyDatePicker
        value={filters.date}
        showValue={filters.date ? format(filters.date, "PPP") : null}
        onSelectedDateChanged={onDateSelect}
        placeholder="Select date"
        minDate={today}
        className="min-h-12 w-full justify-start rounded-xl border-neutral-200 text-sm font-semibold"
        popoverContentClassName="z-[120]"
      />
      <button
        type="button"
        onClick={() => onDateSelect(null)}
        className="mt-5 min-h-11 w-full rounded-full border border-neutral-200 text-sm font-semibold text-neutral-950"
      >
        Clear dates
      </button>
    </div>
  );
}

export function SearchBox({
  filters,
  onSelect,
  onSearch,
  compact = false,
  searchRef,
  mobileSummary = false,
  showMobileSummaryControls = true,
  mobileBackHref,
  onMobileMapClick,
  marketplaceItems = [],
}) {
  const router = useRouter();
  const [activePanel, setActivePanel] = React.useState(null);
  const [mobileSearchOpen, setMobileSearchOpen] = React.useState(false);
  const [locatingCurrentLocation, setLocatingCurrentLocation] =
    React.useState(false);
  const [treatmentTab, setTreatmentTab] = React.useState(
    normalizeTreatmentTab(filters.searchType),
  );
  const rootRef = React.useRef(null);
  const treatmentInputRef = React.useRef(null);
  const locationInputRef = React.useRef(null);
  React.useImperativeHandle(searchRef, () => rootRef.current, [rootRef]);
  const dynamicTreatmentItems = React.useMemo(() => {
    const staticLabels = new Set(
      treatmentItems.map((item) => `${item.type}-${item.label}`),
    );
    const categories = new Map();
    const venues = [];

    marketplaceItems.forEach((item) => {
      if (item.category && !staticLabels.has(`treatments-${item.category}`)) {
        categories.set(item.category, {
          label: item.category,
          type: "treatments",
        });
      }

      venues.push({
        id: item.id,
        label: item.name,
        description: [item.category, item.location].filter(Boolean).join(" · "),
        distance: item.distance,
        type: "venues",
      });
    });

    return [...treatmentItems, ...Array.from(categories.values()), ...venues];
  }, [marketplaceItems]);

  React.useEffect(() => {
    const handlePointerDown = (event) => {
      const target = event.target;
      const isPortalPopoverClick =
        target instanceof Element &&
        target.closest(
          '[data-slot="popover-content"], [data-radix-popper-content-wrapper]',
        );

      if (isPortalPopoverClick) return;

      if (!rootRef.current?.contains(event.target)) {
        setActivePanel(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActivePanel(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  React.useEffect(() => {
    if (activePanel === "treatment") treatmentInputRef.current?.focus();
    if (activePanel === "location") locationInputRef.current?.focus();
  }, [activePanel]);

  const activeTreatmentTab = normalizeTreatmentTab(treatmentTab);

  const handleSelect = (key, value) => {
    onSelect(key, value);
    setActivePanel(null);
  };

  const handleDateSelect = (date) => {
    onSelect("date", date);
    onSelect("time", formatDateLabel(date));
    setActivePanel(null);
  };

  const handleLocationInputChange = (event) => {
    onSelect("location", event.target.value);
    onSelect("addressName", event.target.value);
    onSelect("placeId", "");
    onSelect("searchPlaceId", "");
    onSelect("latitude", "");
    onSelect("longitude", "");
    onSelect("useCurrentLocation", false);
    setActivePanel("location");
  };

  const handleLocationSelected = (place) => {
    const label = place?.formatted_address || place?.name || "";
    const placeId = place?.place_id || "";

    onSelect("location", label);
    onSelect("addressName", label);
    onSelect("placeId", placeId);
    onSelect("searchPlaceId", placeId);
    onSelect("latitude", place?.geometry?.location?.lat?.() || "");
    onSelect("longitude", place?.geometry?.location?.lng?.() || "");
    onSelect("useCurrentLocation", false);
    setActivePanel(null);
  };

  const clearLocation = (event) => {
    event.stopPropagation();
    onSelect("location", "");
    onSelect("addressName", "");
    onSelect("placeId", "");
    onSelect("searchPlaceId", "");
    onSelect("latitude", "");
    onSelect("longitude", "");
    onSelect("useCurrentLocation", false);
  };

  const handleCurrentLocationSelect = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      onSelect("location", "Current location");
      onSelect("addressName", "Current location");
      onSelect("useCurrentLocation", true);
      setActivePanel(null);
      return;
    }

    setLocatingCurrentLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        onSelect("location", "Current location");
        onSelect("addressName", "Current location");
        onSelect("placeId", "");
        onSelect("searchPlaceId", "");
        onSelect("latitude", latitude);
        onSelect("longitude", longitude);
        onSelect("useCurrentLocation", true);
        setLocatingCurrentLocation(false);
        setActivePanel(null);
      },
      () => {
        setLocatingCurrentLocation(false);
        setActivePanel(null);
      },
      { enableHighAccuracy: true, maximumAge: 300000, timeout: 10000 },
    );
  };

  const handleSearch = (overrideFilters = null) => {
    const hasFilterOverride =
      overrideFilters &&
      typeof overrideFilters === "object" &&
      !("nativeEvent" in overrideFilters) &&
      !("currentTarget" in overrideFilters);
    const searchFilters = hasFilterOverride
      ? overrideFilters
      : {
          ...filters,
          searchType: activeTreatmentTab,
        };
    setActivePanel(null);
    setMobileSearchOpen(false);
    onSearch?.(searchFilters);
  };

  const summaryTitle = filters.treatment || "All treatments and venues";
  const summaryMeta = `${filters.time || "Any time"} · ${
    filters.location || "Current location"
  }`;

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative w-full",
        compact
          ? "max-w-full"
          : cn(
              "mx-auto mt-8 max-w-6xl md:mt-14",
              mobileSummary
                ? "lg:rounded-full lg:border-[5px] lg:border-[#ffd8b5] lg:bg-white/45"
                : "rounded-[28px] border-[5px] border-[#ffd8b5] bg-white/45 md:rounded-full",
            ),
      )}
    >
      {mobileSummary ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => setMobileSearchOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setMobileSearchOpen(true);
            }
          }}
          className="flex min-h-14 w-full items-center gap-3 rounded-full border border-neutral-200 bg-white px-3 text-left shadow-[0_8px_24px_rgba(15,15,15,0.08)] lg:hidden"
        >
          {showMobileSummaryControls ? (
            <span
              role={mobileBackHref ? "button" : undefined}
              tabIndex={mobileBackHref ? 0 : undefined}
              aria-label={mobileBackHref ? "Go to home page" : undefined}
              onClick={(event) => {
                if (!mobileBackHref) return;
                event.stopPropagation();
                router.push(mobileBackHref);
              }}
              onKeyDown={(event) => {
                if (!mobileBackHref) return;
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  event.stopPropagation();
                  router.push(mobileBackHref);
                }
              }}
              className="flex size-10 shrink-0 items-center justify-center rounded-full text-neutral-900"
            >
              <ArrowLeft className="size-5" />
            </span>
          ) : null}
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-neutral-950">
              {summaryTitle}
            </span>
            <span className="block truncate text-xs text-neutral-500">
              {summaryMeta}
            </span>
          </span>
          {showMobileSummaryControls ? (
            <span
              role="button"
              tabIndex={0}
              aria-label={onMobileMapClick ? "Toggle map view" : "Search"}
              onClick={(event) => {
                event.stopPropagation();
                if (onMobileMapClick) {
                  onMobileMapClick();
                  return;
                }
                handleSearch();
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  event.stopPropagation();
                  if (onMobileMapClick) {
                    onMobileMapClick();
                    return;
                  }
                  handleSearch();
                }
              }}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950"
            >
              <MapIcon className="size-5" />
            </span>
          ) : null}
        </div>
      ) : null}

      <div
        className={cn(
          "flex bg-neutral-100 p-1 shadow-[0_18px_55px_rgba(15,15,15,0.10)]",
          compact
            ? "hidden min-h-12 min-w-0 rounded-full border border-neutral-200 lg:flex"
            : cn(
                "border border-neutral-100 lg:flex-row lg:items-center lg:rounded-full",
                mobileSummary
                  ? "hidden lg:flex"
                  : "flex-col rounded-[24px] md:flex",
              ),
        )}
      >
        <div
          role="button"
          tabIndex={0}
          onClick={() =>
            setActivePanel((panel) =>
              panel === "treatment" ? null : "treatment",
            )
          }
          onKeyDown={(event) => {
            if (event.target instanceof HTMLInputElement) return;
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setActivePanel((panel) =>
                panel === "treatment" ? null : "treatment",
              );
            }
          }}
          className={cn(
            "flex min-w-0 flex-1 items-center gap-3 rounded-full px-4 text-left transition hover:bg-neutral-50",
            compact ? "min-h-10 basis-0" : "min-h-16 lg:max-w-[340px]",
            activePanel === "treatment" &&
              "bg-white shadow-[0_12px_40px_rgba(15,15,15,0.14)] ring-1 ring-neutral-200",
          )}
        >
          <Search className="size-5 text-neutral-800" />
          <input
            ref={treatmentInputRef}
            value={filters.treatment || ""}
            onClick={(event) => {
              event.stopPropagation();
              setActivePanel("treatment");
            }}
            onChange={(event) => {
              onSelect("treatment", event.target.value);
              setActivePanel("treatment");
            }}
            placeholder="All treatments"
            className={cn(
              "min-w-0 flex-1 truncate bg-transparent font-semibold text-neutral-950 outline-none placeholder:text-neutral-500",
              compact ? "text-sm" : "text-sm md:text-base",
            )}
          />
          {filters.treatment ? (
            <span
              role="button"
              tabIndex={0}
              onClick={(event) => {
                event.stopPropagation();
                onSelect("treatment", "");
              }}
              className="flex size-5 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100"
            >
              <X className="size-3.5" />
            </span>
          ) : null}
        </div>

        <div className="hidden h-8 w-px self-center bg-neutral-200 md:block" />

        <div
          role="button"
          tabIndex={0}
          onClick={() =>
            setActivePanel((panel) =>
              panel === "location" ? null : "location",
            )
          }
          onKeyDown={(event) => {
            if (event.target instanceof HTMLInputElement) return;
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setActivePanel((panel) =>
                panel === "location" ? null : "location",
              );
            }
          }}
          className={cn(
            "flex min-w-0 flex-1 items-center gap-3 rounded-full px-4 text-left transition hover:bg-neutral-50",
            compact ? "min-h-10 basis-0" : "min-h-16",
            activePanel === "location" &&
              "bg-white shadow-[0_12px_40px_rgba(15,15,15,0.14)] ring-1 ring-neutral-200",
          )}
        >
          <MapPin className="size-5 text-neutral-800" />
          <GoogleAddressSearch
            variant="marketplace"
            searchType="geocode"
            value={filters.location || ""}
            onClick={(event) => {
              event.stopPropagation();
              setActivePanel("location");
            }}
            onFocus={() => setActivePanel("location")}
            onChange={handleLocationInputChange}
            onSelected={handleLocationSelected}
            placeholder="Current location"
            className={cn(compact ? "text-sm" : "text-sm md:text-base")}
          />
          {filters.location ? (
            <span
              role="button"
              tabIndex={0}
              onClick={clearLocation}
              className="flex size-5 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100"
            >
              <X className="size-3.5" />
            </span>
          ) : null}
        </div>

        <div className="hidden h-8 w-px self-center bg-neutral-200 md:block" />

        <button
          type="button"
          onClick={() =>
            setActivePanel((panel) => (panel === "time" ? null : "time"))
          }
          className={cn(
            "flex min-w-0 flex-1 items-center gap-3 rounded-full px-4 text-left transition hover:bg-neutral-50",
            compact ? "hidden min-h-10 basis-0 lg:flex" : "min-h-16",
            activePanel === "time" &&
              "bg-white shadow-[0_12px_40px_rgba(15,15,15,0.14)] ring-1 ring-neutral-200",
          )}
        >
          <CalendarDays className="size-5 text-neutral-800" />
          <span
            className={cn(
              "min-w-0 truncate font-semibold text-neutral-950",
              compact ? "text-sm" : "text-sm md:text-base",
            )}
          >
            {filters.time || "Any time"}
          </span>
        </button>

        <Button
          onClick={handleSearch}
          aria-label="Search"
          className={cn(
            "bg-fe-primary hover:bg-fe-primary shrink-0 rounded-full text-white hover:ring-4 hover:ring-neutral-100",
            compact
              ? "size-10 min-h-10 px-0 md:min-w-10"
              : "min-h-14 px-8 text-base font-medium md:min-w-28",
          )}
        >
          {compact ? <Search className="size-4" /> : "Search"}
        </Button>
      </div>

      <SearchDropdown
        activePanel={activePanel}
        filters={filters}
        treatmentTab={activeTreatmentTab}
        onTreatmentTabChange={setTreatmentTab}
        treatmentItems={dynamicTreatmentItems}
        onSelect={handleSelect}
        onDateSelect={handleDateSelect}
        onCurrentLocationSelect={handleCurrentLocationSelect}
        locatingCurrentLocation={locatingCurrentLocation}
      />

      {mobileSummary ? (
        <MobileSearchDialog
          open={mobileSearchOpen}
          onOpenChange={setMobileSearchOpen}
          filters={filters}
          onSelect={onSelect}
          onSearch={handleSearch}
          treatmentTab={activeTreatmentTab}
          setTreatmentTab={setTreatmentTab}
          treatmentItems={dynamicTreatmentItems}
          onCurrentLocationSelect={handleCurrentLocationSelect}
          locatingCurrentLocation={locatingCurrentLocation}
        />
      ) : null}
    </div>
  );
}

function MobileSearchDialog({
  open,
  onOpenChange,
  filters,
  onSelect,
  onSearch,
  treatmentTab,
  setTreatmentTab,
  treatmentItems,
  onCurrentLocationSelect,
  locatingCurrentLocation,
}) {
  const [activeField, setActiveField] = React.useState(null);
  const treatmentLabel = filters.treatment || "All treatments";
  const locationLabel = filters.location || "Current location";
  const timeLabel = filters.time || "Any time";
  const visibleTreatments = treatmentItems.filter(
    (item) =>
      treatmentTab === "all" ||
      item.type === treatmentTab ||
      item.type === "all",
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-1/2 left-1/2 flex h-[100dvh] max-h-none w-full max-w-none translate-x-[-50%] translate-y-[-50%] flex-col border-0 bg-white p-5 shadow-none sm:rounded-none"
      >
        <div className="flex items-center justify-between">
          <DialogTitle className="text-2xl font-semibold">Search</DialogTitle>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="flex size-10 items-center justify-center rounded-full"
            aria-label="Close search"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="mt-6 space-y-3">
          <button
            type="button"
            onClick={() =>
              setActiveField(activeField === "treatment" ? null : "treatment")
            }
            className="flex min-h-12 w-full items-center gap-3 rounded-md border border-neutral-200 px-4 text-left"
          >
            <Search className="size-4 text-neutral-700" />
            <span className="text-sm font-medium">{treatmentLabel}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveField(activeField === "location" ? null : "location")
            }
            className="flex min-h-12 w-full items-center gap-3 rounded-md border border-neutral-200 px-4 text-left"
          >
            <MapPin className="size-4 text-neutral-700" />
            <span className="text-sm font-medium">{locationLabel}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveField(activeField === "date" ? null : "date")
            }
            className="flex min-h-12 w-full items-center gap-3 rounded-md border border-neutral-200 px-4 text-left"
          >
            <CalendarDays className="size-4 text-neutral-700" />
            <span className="text-sm font-medium">{timeLabel}</span>
          </button>
        </div>

        <div className="mt-6 flex-1 overflow-y-auto pb-6">
          {activeField === "treatment" ? (
            <div className="rounded-2xl bg-white">
              <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
                {treatmentTabs.map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setTreatmentTab(tab.value)}
                    className={cn(
                      "min-h-9 shrink-0 rounded-full border px-4 text-sm font-medium",
                      treatmentTab === tab.value
                        ? "border-fe-primary text-fe-primary"
                        : "border-neutral-300",
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <p className="mb-3 font-semibold">Treatments</p>
              <div className="space-y-2">
                {visibleTreatments.map((item, index) => (
                  <button
                    key={`${item.type}-${item.id || item.label}-${index}`}
                    type="button"
                    onClick={() => {
                      onSelect(
                        "treatment",
                        item.label === "All treatments" ? "" : item.label,
                      );
                      setActiveField(null);
                    }}
                    className="flex min-h-12 w-full items-center gap-3 rounded-lg px-2 text-left hover:bg-neutral-50"
                  >
                    <span className="text-fe-primary flex size-9 items-center justify-center rounded-full bg-neutral-100">
                      <Search className="size-4" />
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {activeField === "location" ? (
            <div className="space-y-4">
              <div className="flex min-h-12 items-center gap-3 rounded-md border border-neutral-200 px-4">
                <MapPin className="size-4 shrink-0 text-neutral-700" />
                <GoogleAddressSearch
                  variant="marketplace"
                  searchType="geocode"
                  value={filters.location || ""}
                  onChange={(event) => {
                    onSelect("location", event.target.value);
                    onSelect("addressName", event.target.value);
                    onSelect("placeId", "");
                    onSelect("searchPlaceId", "");
                    onSelect("latitude", "");
                    onSelect("longitude", "");
                    onSelect("useCurrentLocation", false);
                  }}
                  onSelected={(place) => {
                    const label = place?.formatted_address || place?.name || "";
                    const placeId = place?.place_id || "";

                    onSelect("location", label);
                    onSelect("addressName", label);
                    onSelect("placeId", placeId);
                    onSelect("searchPlaceId", placeId);
                    onSelect(
                      "latitude",
                      place?.geometry?.location?.lat?.() || "",
                    );
                    onSelect(
                      "longitude",
                      place?.geometry?.location?.lng?.() || "",
                    );
                    onSelect("useCurrentLocation", false);
                    setActiveField(null);
                  }}
                  placeholder="Current location"
                  className="text-sm"
                />
              </div>
              {!filters.location ? (
                <button
                  type="button"
                  onClick={() => {
                    onCurrentLocationSelect();
                    setActiveField(null);
                  }}
                  className="flex min-h-12 w-full items-center gap-3 rounded-lg px-2 text-left hover:bg-neutral-50"
                >
                  <span className="text-fe-primary flex size-9 items-center justify-center rounded-full bg-neutral-100">
                    <MapPin className="size-4" />
                  </span>
                  <span className="text-sm font-medium">
                    {locatingCurrentLocation
                      ? "Finding your location..."
                      : "Current location"}
                  </span>
                </button>
              ) : null}
            </div>
          ) : null}

          {activeField === "date" ? (
            <div className="space-y-3">
              {[new Date(), getTomorrow()].map((date, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    onSelect("date", date);
                    onSelect("time", formatDateLabel(date));
                    setActiveField(null);
                  }}
                  className="min-h-14 w-full rounded-lg border border-neutral-200 px-4 text-left"
                >
                  <span className="block font-semibold">
                    {index === 0 ? "Today" : "Tomorrow"}
                  </span>
                  <span className="text-sm text-neutral-500">
                    {format(date, "EEE, d MMM")}
                  </span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="border-t border-neutral-100 pt-3">
          <Button
            onClick={onSearch}
            className="min-h-12 w-full rounded-full bg-neutral-950 text-white hover:bg-neutral-800"
          >
            Search
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
