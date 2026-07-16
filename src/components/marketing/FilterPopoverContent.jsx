import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { useMarketingCampaign } from "@/app/(auth)/marketing/actions/MarketingContext";

export function FilterPopoverContent({ type, onClose }) {
  const campaign = useMarketingCampaign(type);
  const {
    activeFilterPanel,
    applyFilters,
    closeFilterPanel,
    filterSummary,
    isFetchingClients,
    openProductsFilterPanel,
    openServicesFilterPanel,
    pendingFilters,
    resetFilters,
    updatePendingFilter,
  } = campaign;

  if (activeFilterPanel === "services") {
    return (
      <div className="flex flex-col" style={{ height: 380 }}>
        <ServicesSubPanel campaign={campaign} />

        <div className="flex gap-2 px-4 py-3 border-t border-neutral-100">
          <Button
            variant="outline"
            className="flex-1"
            onClick={closeFilterPanel}
          >
            Back
          </Button>
          <Button className="flex-1" onClick={closeFilterPanel}>
            Done
          </Button>
        </div>
      </div>
    );
  }

  if (activeFilterPanel === "products") {
    return (
      <div className="flex flex-col" style={{ height: 380 }}>
        <ProductsSubPanel campaign={campaign} />

        <div className="flex gap-2 px-4 py-3 border-t border-neutral-100">
          <Button
            variant="outline"
            className="flex-1"
            onClick={closeFilterPanel}
          >
            Back
          </Button>
          <Button className="flex-1" onClick={closeFilterPanel}>
            Done
          </Button>
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col">
      <ScrollArea style={{ maxHeight: 320 }}>
        <div className="flex flex-col gap-4 px-4 pt-4 pb-2">
          {/* Last visit */}
          <div>
            <p className="text-xs font-semibold text-neutral-500 uppercase mb-2.5">
              Last visit date
            </p>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm w-[130px]">Not seen in the last</span>
              <input
                type="number"
                min={0}
                value={pendingFilters.not_seen_months}
                onChange={(e) =>
                  updatePendingFilter("not_seen_months", e.target.value)
                }
                className="w-14 h-8 border rounded-md text-sm text-center"
              />
              <span className="text-sm">months</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm w-[130px]">Last seen in the last</span>
              <input
                type="number"
                min={0}
                value={pendingFilters.seen_within_months}
                onChange={(e) =>
                  updatePendingFilter("seen_within_months", e.target.value)
                }
                className="w-14 h-8 border rounded-md text-sm text-center"
              />
              <span className="text-sm">months</span>
            </div>
          </div>

          <div className="h-px bg-neutral-100" />

          {/* Appointments */}
          <div>
            <p className="text-xs font-semibold text-neutral-500 uppercase mb-2.5">
              Number of appointments
            </p>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                value={pendingFilters.min_appointments}
                onChange={(e) =>
                  updatePendingFilter("min_appointments", e.target.value)
                }
                className="w-16 h-8 border rounded-md text-sm text-center"
              />
              <span className="text-sm">or more</span>
            </div>
          </div>

          <div className="h-px bg-neutral-100" />

          {/* Spend */}
          <div>
            <p className="text-xs font-semibold text-neutral-500 uppercase mb-2.5">
              Total spend
            </p>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                value={pendingFilters.min_spend}
                onChange={(e) =>
                  updatePendingFilter("min_spend", e.target.value)
                }
                className="w-16 h-8 border rounded-md text-sm text-center"
              />
              <span className="text-sm">or more</span>
            </div>
          </div>

          <div className="h-px bg-neutral-100" />
        </div>
      </ScrollArea>

      <div className="px-4 py-3 space-y-2 border-t border-neutral-100">
        <button
          type="button"
          onClick={openServicesFilterPanel}
          className="flex items-center justify-between w-full px-4 py-2 border rounded-md hover:bg-neutral-50"
        >
          <span className="text-xs font-semibold text-neutral-500 uppercase">
            Past services
          </span>
          <span className="text-sm text-neutral-600">
            {filterSummary.servicesLabel}
          </span>
        </button>

        <button
          type="button"
          onClick={openProductsFilterPanel}
          className="flex items-center justify-between w-full px-4 py-2 border rounded-md hover:bg-neutral-50"
        >
          <span className="text-xs font-semibold text-neutral-500 uppercase">
            Past retail
          </span>
          <span className="text-sm text-neutral-600">
            {filterSummary.productsLabel}
          </span>
        </button>
      </div>

      {/* Footer */}
      <div className="flex gap-2 px-4 py-3 border-t">
        <Button variant="outline" className="flex-1" onClick={resetFilters}>
          Reset filters
        </Button>

        <Button
          className="flex-1"
          onClick={async () => {
            await applyFilters();
            onClose();
          }}
        >
          {isFetchingClients ? "Loading..." : "Apply filters"}
        </Button>
      </div>
    </div>
  );
}

function ServicesSubPanel({ campaign }) {
  const timerRef = useRef(null);
  const {
    fetchServices,
    isFetchingServices,
    pendingFilters,
    services,
    togglePendingService,
  } = campaign;

  const handleSearch = (e) => {
    const val = e.target.value;

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      fetchServices(val);
    }, 400);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="px-4 pt-3 pb-2">
        <div className="relative">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 z-50"
          />
          <input
            placeholder="Search"
            className="w-full pl-8 pr-3 h-8 text-sm border border-neutral-200 rounded-md bg-neutral-50 outline-none focus:ring-1 focus:ring-neutral-400"
            onChange={handleSearch}
          />
        </div>
      </div>

      {/* List */}
      <ScrollArea className="flex-1 px-2">
        <div className="flex flex-col py-1">
          {isFetchingServices ? (
            <p className="text-sm text-neutral-400 text-center py-6">
              Loading…
            </p>
          ) : services.length === 0 ? (
            <p className="text-sm text-neutral-400 text-center py-6">
              No services found
            </p>
          ) : (
            services.map((service) => {
              const checked = pendingFilters.services.includes(service.id);

              return (
                <div
                  key={service.id}
                  onClick={() => togglePendingService(service.id)}
                  className="flex items-center justify-between px-2 py-2 rounded-md cursor-pointer hover:bg-neutral-50"
                >
                  <span className="text-sm text-neutral-800">
                    {service.name}
                  </span>

                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => togglePendingService(service.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              );
            })
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

function ProductsSubPanel({ campaign }) {
  const timerRef = useRef(null);
  const {
    fetchProducts,
    isFetchingProducts,
    pendingFilters,
    products,
    togglePendingProduct,
  } = campaign;

  const handleSearch = (e) => {
    const val = e.target.value;
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      fetchProducts(val);
    }, 400);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="px-4 pt-3 pb-2">
        <div className="relative">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 z-50"
          />
          <input
            placeholder="Search"
            className="w-full pl-8 pr-3 h-8 text-sm border border-neutral-200 rounded-md bg-neutral-50 outline-none focus:ring-1 focus:ring-neutral-400"
            onChange={handleSearch}
          />
        </div>
      </div>

      {/* List */}
      <ScrollArea className="flex-1 px-2">
        <div className="flex flex-col py-1">
          {isFetchingProducts ? (
            <p className="text-sm text-neutral-400 text-center py-6">
              Loading…
            </p>
          ) : products.length === 0 ? (
            <p className="text-sm text-neutral-400 text-center py-6">
              No products found
            </p>
          ) : (
            products.map((product) => {
              const checked = pendingFilters.products.includes(product.id);
              return (
                <div
                  key={product.id}
                  onClick={() => togglePendingProduct(product.id)}
                  className="flex items-center justify-between px-2 py-2 rounded-md cursor-pointer hover:bg-neutral-50"
                >
                  <span className="text-sm text-neutral-800">
                    {product.product_name}
                  </span>
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => togglePendingProduct(product.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              );
            })
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
