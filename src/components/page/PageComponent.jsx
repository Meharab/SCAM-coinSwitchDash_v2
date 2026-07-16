import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import React from "react";

export function PageHeader({ children, className, sticky = true, ...props }) {
  const stickyClasses = sticky
    ? "sticky top-0 z-30 xl:bg-white xl:py-3 xl:pb-2 max-xl:mb-0"
    : "";

  return (
    <div
      className={cn(
        "border-neutral-200 bg-neutral-100 max-xl:-mx-4 max-xl:flex max-xl:border-b max-xl:px-4 max-xl:py-3 xl:bg-transparent", // max-lg: → max-xl:
        stickyClasses,
        className,
      )}
      {...props}
    >
      <div className="inline-flex max-xl:mr-2 max-xl:items-center xl:hidden">
        {" "}
        <SidebarTrigger
          icon={<Menu className="mr-1 size-5 text-neutral-500" />}
          className="size-5"
        />
      </div>
      {children}
    </div>
  );
}

export function PageTitle({ children }) {
  return (
    <h3 className="text-lg font-medium text-neutral-900 md:text-2xl">
      {children}
    </h3>
  );
}

export function PageWrapper({ children, className, ...props }) {
  return (
    <div
      className={cn("mx-auto w-full px-4 md:pb-3 xl:px-6 xl:py-3", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function BusinessWrapper({ children, showTitle = true, title }) {
  return (
    <div className="mt-0 w-full px-4 pb-6">
      <PageHeader className={cn("mb-0", !showTitle && "md:hidden")}>
        {showTitle && (
          <PageTitle>
            <span className="ml-1 hidden md:inline-block">{title}</span>
            <span className="ml-1 inline-block md:hidden">
              Settings / {title}
            </span>
          </PageTitle>
        )}
      </PageHeader>
      {children}
    </div>
  );
}

export const BusinessesWrapper = BusinessWrapper;

export default function StickyBottomAction({ onCancel }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-white px-4 py-3 xl:absolute xl:right-0 xl:left-75 xl:rounded-b-lg xl:px-6 xl:py-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-md font-medium text-zinc-700 max-md:hidden">
          You have unsaved changes
        </p>
        <div className="flex items-center gap-3 max-md:w-full">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="max-md:w-full"
            >
              Cancel
            </Button>
          )}
          <Button type="submit" className="max-md:w-full">
            Save
          </Button>
        </div>
      </div>
    </div>
  );;
}

export function PageHeaderActions({ children, className, ...props }) {
  return (
    <div
      className="max-lg:fixed max-lg:bottom-0 max-lg:left-0 max-lg:z-10 max-lg:w-full max-lg:border-t max-lg:bg-white max-lg:p-4"
      {...props}
    >
      <div className={cn("flex gap-3 max-lg:w-full", className)}>
        {children}
      </div>
    </div>
  );
}
