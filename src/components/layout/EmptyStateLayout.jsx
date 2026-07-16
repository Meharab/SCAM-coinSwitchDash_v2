"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Can } from "@/components/auth/Can";
import { UPGRADE_BADGE_ROUTES } from "@/components/sidebar/app-sidebar";
import { usePlanLimitContext } from "@/context/PlanLimitProvider";

export default function EmptyStateLayout({
  icon: Icon,
  title,
  description,
  primaryAction,
  secondaryAction,
  howItWorks,
  routeKey,
}) {
  const { canAccessFeature, redirectToBilling } = usePlanLimitContext();

  const requiredEntitlement = routeKey ? UPGRADE_BADGE_ROUTES[routeKey] : null;
  const isUpgradeRoute = Boolean(
    requiredEntitlement && !canAccessFeature(requiredEntitlement),
  );

  const handlePrimaryClick = () => {
    if (isUpgradeRoute) {
      redirectToBilling();
      return;
    }
    primaryAction?.onClick();
  };

  return (
    <>
      {/* Empty State Section */}
      <div className="border border-dashed border-neutral-300 rounded-lg p-12 mx-auto text-center mt-6 mb-10">
        <div className="mx-auto mb-4 w-16 h-16 rounded-lg bg-neutral-200 flex items-center justify-center">
          <Icon className="size-8 text-neutral-600" />
        </div>

        <h3 className="text-lg font-semibold mb-2 text-neutral-900">{title}</h3>

        <p className="text-neutral-600 mb-6">{description}</p>

        <div className="flex flex-wrap justify-center gap-3">
          {primaryAction && (
            <Can permission={primaryAction.permission}>
              {primaryAction.render ? (
                primaryAction.render()
              ) : (
                <Button
                  variant="gradient"
                  className="h-10 px-4"
                  onClick={handlePrimaryClick}
                >
                  {isUpgradeRoute ? "Upgrade Plan" : primaryAction.label}
                </Button>
              )}
            </Can>
          )}

          {secondaryAction && (
            <Button
              variant="outline"
              className="h-10 px-4"
              onClick={secondaryAction.onClick}
            >
              {secondaryAction.label}
            </Button>
          )}
        </div>
      </div>

      {/* How it Works Section */}
      {howItWorks && (
        <div className="mx-auto mb-24 mt-15">
          <h2 className="text-xl font-semibold text-neutral-900 mb-6">
            How it works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorks?.map((item, index) => {
              const ItemIcon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-neutral-200 p-8"
                >
                  <div className="bg-neutral-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <ItemIcon className="size-6 text-neutral-600" />
                  </div>

                  <h3 className="font-semibold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
