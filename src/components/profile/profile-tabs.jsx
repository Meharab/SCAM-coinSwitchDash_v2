import { USER_SETTINGS} from "@/components/sidebar/app-sidebar";
import {
  commonTabsListClassName,
  commonTabsTriggerClassName,
} from "@/components/ui/common-tabs";
import { cn } from "@/lib/utils";
import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function ProfileTabs() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex mt-9 mb-6">
      <div className={cn(commonTabsListClassName, "flex-wrap")}>
        {USER_SETTINGS.map((tab) => (
          <Link
            href={tab.url}
            key={tab.label}
            aria-current={pathname === tab.url ? "page" : undefined}
            className={cn(
              commonTabsTriggerClassName,
              pathname === tab.url &&
              "border border-neutral-200 bg-white text-neutral-950 shadow-[0_1px_3px_rgba(0,0,0,0.08)]",
            )}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
