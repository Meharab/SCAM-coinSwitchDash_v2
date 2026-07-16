"use client";

import Link from "next/link";
import {ArrowRight, Check, ChevronDown, ChevronRight, CircleDashed} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ProgressRingIcon } from "@/components/icons/common";
import useApi from "@/hooks/useApi";
import { cn } from "@/lib/utils";

const SETUP_GUIDE_REFRESH_EVENT = "zobliss:setup-guide-refresh";
const DISMISSED_STORAGE_KEY = "zobliss-setup-guide-dismissed";

const SETUP_STEPS = [
  { id: "services", label: "Add a service", href: "/catalog/services/create" },
  {
    id: "staff",
    label: "Add a team member",
    href: "/team/team-members?open=add-member",
  },
  {
    id: "booking",
    label: "Set up online booking",
    href: "/settings/business/online-booking",
  },
  {
    id: "client_billing",
    label: "Set up client billing",
    href: "/settings/business/client-billing-settings",
  },
];

const INITIAL_PROGRESS = {
  services: false,
  staff: false,
  booking: false,
  client_billing: false,
};

function getStoredBoolean(key, fallback) {
  if (typeof window === "undefined") return fallback;
  const value = window.localStorage.getItem(key);
  return value === null ? fallback : value === "true";
}

function SetupStepIcon({ complete }) {
  if (complete) {
    return (
      <span className="flex size-5 items-center justify-center rounded-full bg-neutral-900 text-white">
        <Check className="size-2.5" strokeWidth={2.75} />
      </span>
    );
  }

  return (
    <span className="flex size-5 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-400">
      <CircleDashed className="size-3.5" strokeWidth={1.8} />
    </span>
  );
}

function SetupProgressRing({ completedCount, totalSteps, className }) {
  return (
    <div
      className={cn(
        "relative flex size-10 shrink-0 items-center justify-center rounded-full",
        className,
      )}
    >
      <ProgressRingIcon
        value={completedCount}
        total={totalSteps}
        className="size-full"
        radius={6}
        strokeWidth={1}
        trackColor="rgba(17,17,13,0.14)"
        progressColor="#2a2e2e"
      />
      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold tracking-tight text-neutral-900">
        {completedCount}/{totalSteps}
      </span>
    </div>
  );
}

export function SetupGuideWidget() {
  const api = useApi();
  const { isMobile, state ,setOpenMobile} = useSidebar();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDismissed, setIsDismissed] = useState(() =>
    getStoredBoolean(DISMISSED_STORAGE_KEY, false),
  );
  const [progress, setProgress] = useState(INITIAL_PROGRESS);

  const fetchProgress = useCallback(async () => {
    try {
      const response = await api.get("/api/setup-guide-progress");
      const nextProgress = {
        ...INITIAL_PROGRESS,
        ...(response?.data?.data ?? {}),
      };
      const nextIsFullyCompleted = Object.values(nextProgress).every(Boolean);

      setProgress(nextProgress);
      setIsDismissed(nextIsFullyCompleted);
      window.localStorage.setItem(
        DISMISSED_STORAGE_KEY,
        nextIsFullyCompleted ? "true" : "false",
      );

      if (nextIsFullyCompleted) {
        setIsExpanded(false);
      }
    } catch {
      setProgress(INITIAL_PROGRESS);
    }
  }, [api]);

  useEffect(() => {
    const id = window.setTimeout(fetchProgress, 0);
    return () => window.clearTimeout(id);
  }, [fetchProgress]);

  useEffect(() => {
    window.addEventListener(SETUP_GUIDE_REFRESH_EVENT, fetchProgress);

    return () => {
      window.removeEventListener(SETUP_GUIDE_REFRESH_EVENT, fetchProgress);
    };
  }, [fetchProgress]);

  const steps = useMemo(
    () => SETUP_STEPS.map((step) => ({ ...step, complete: progress[step.id] })),
    [progress],
  );

  const completedCount = steps.filter((s) => s.complete).length;
  const remainingCount = steps.length - completedCount;
  const isFullyCompleted = completedCount === steps.length;
  const isCollapsed = state === "collapsed" && !isMobile;
  const panelSide = isCollapsed ? "right" : "top";
  const panelAlign = isCollapsed ? "end" : "start";

  const dismissGuide = useCallback(() => {
    setIsDismissed(true);
    setIsExpanded(false);
    window.localStorage.setItem(DISMISSED_STORAGE_KEY, "true");
  }, []);

  if (isDismissed || isFullyCompleted) return null;

  return (
    <DropdownMenu
      open={isExpanded}
      onOpenChange={(open) => {
        setIsExpanded(open);
        if (open) {
          void fetchProgress();
        }
      }}
    >
      <div
        className={`flex w-full`}
      >
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            aria-label="Complete your setup"
            title={isCollapsed ? "Complete your setup" : undefined}
            className={cn(
              "cursor-pointer transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-900/20 rounded-lg border border-neutral-300  hover:border-neutral-300 hover:shadow-[0_12px_28px_rgba(17,17,13,0.09)]",
              isCollapsed
                ? "flex size-11 items-center justify-center"
                : "flex w-full items-center gap-3 px-3 py-3 text-left",
            )}
          >
            <SetupProgressRing
              completedCount={completedCount}
              totalSteps={steps.length}
              className={isCollapsed ? "size-8" : "size-11"}
            />
            {!isCollapsed && (
              <>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-medium leading-5 text-neutral-900">
                    Complete setup
                  </p>
                  <p className="mt-1 text-sm leading-4.5 text-neutral-600">
                    {remainingCount} step{remainingCount === 1 ? "" : "s"} left
                  </p>
                </div>
                <ChevronRight className="size-4 shrink-0 text-neutral-600" />
              </>
            )}
          </button>
        </DropdownMenuTrigger>
      </div>

      <DropdownMenuContent
        side={panelSide}
        align={panelAlign}
        sideOffset={isCollapsed ? 8 : 10}
        collisionPadding={12}
        className={cn(
          "z-50 w-[19rem] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-2xl border border-neutral-200 bg-white p-0 shadow-none filter drop-shadow-[0_10px_8px_rgba(0,0,0,0.04)]",
          isCollapsed && "min-w-0",
        )}
      >
        <div className="flex h-auto w-full items-start justify-between rounded-none bg-white border-b border-b-neutral-200 px-3 py-4 text-left text-neutral-900">
          <Button variant="ghost" size="icon" className="absolute top-2 right-3" onClick={() => setIsExpanded(false)}>
            <ChevronDown className="mt-0.5 shrink-0 text-neutral-800" />
          </Button>
          <div className="flex min-w-0 gap-3 items-center">
            <SetupProgressRing
              completedCount={completedCount}
              totalSteps={steps.length}
              className="size-11 bg-white/95"
            />
            <div>
              <p className="text-base font-medium leading-5 tracking-tight">
                Complete your setup
              </p>
              <p className="mt-1 text-sm text-neutral-800/80">{remainingCount} step{remainingCount === 1 ? "" : "s"} left to complete setup
                <br className="hidden sm:block"/>to get the most out of Zobliss</p>
            </div>
          </div>

        </div>

        <div className="space-y-3">
          <div className="overflow-hidden border-b border-neutral-200 bg-white">
            {steps.map((step, index) => (
              <Link
                key={step.id}
                href={step.href}
                onClick={() => {
                  setIsExpanded(false);

                  if (isMobile) {
                    setOpenMobile(false);
                  }
                }}
                className={cn(
                  "flex min-h-[52px] items-center gap-3 px-4 py-3 text-neutral-700 transition-colors group",
                  index !== steps.length - 1 && "border-b border-neutral-200",
                )}
              >
                <SetupStepIcon complete={step.complete} />
                <span
                  className={cn(
                    "flex-1 text-sm font-medium leading-5 text-neutral-800",
                    step.complete ? "" : "",
                  )}
                >
                  {step.label}
                </span>
                <div className="group relative flex items-center">
                  <ChevronRight className="absolute right-0 size-4 text-neutral-500 transition-all group-hover:translate-x-1 group-hover:opacity-0" />
                  <ArrowRight className="absolute  right-0 size-4 text-neutral-500 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                </div>

              </Link>
            ))}
          </div>
          <div className="pb-3 px-3">
            <Button
                variant="ghost"
                size="sm"
                onClick={dismissGuide}
                className="h-9 w-full border border-neutral-200 bg-black/4 text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
            >
              Dismiss guide
            </Button>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
