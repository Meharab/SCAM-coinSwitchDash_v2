"use client";

import { AnimatePresence, motion } from "motion/react";
import { SidebarInset } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { useEffect } from "react";

const TRANSITION = { duration: 0.25 };
const DEFAULT_RIGHT_SIDEBAR_WIDTH = 448;

export function RightSidebarLayout({
  children,
  rightSidebar,
  isOpen,
  className,
  sidebarWidth = DEFAULT_RIGHT_SIDEBAR_WIDTH,
}) {
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile && isOpen) {
      document.documentElement.classList.add("overflow-hidden");
      document.body.classList.add("overflow-hidden");
      return () => {
        document.documentElement.classList.remove("overflow-hidden");
        document.body.classList.remove("overflow-hidden");
      };
    }
  }, [isMobile, isOpen]);

  return (
    <div className="flex h-full flex-1 gap-2 overflow-hidden">
      <motion.div
        layout
        transition={TRANSITION}
        className={cn("flex min-w-0 flex-1 overflow-hidden", className)}
      >
        <SidebarInset
          className={cn(
            "transition-all duration-300 ease-in-out",
            isOpen && "rounded-r-none",
            className,
          )}
        >
          {children}
        </SidebarInset>
      </motion.div>

      <AnimatePresence mode="wait" initial={false}>
        {isOpen && (
          <motion.aside
            key="right-sidebar"
            initial={{ width: isMobile ? "100%" : 0 }}
            animate={{ width: isMobile ? "100%" : sidebarWidth }}
            exit={{ width: isMobile ? "100%" : 0 }}
            transition={TRANSITION}
            className={cn(
              "bg-background fixed inset-0 z-50 xl:my-2 xl:mr-2 xl:rounded-lg",
              "xl:static xl:z-auto",
              "border-border border",
              "flex shrink-0 flex-col overflow-hidden",
              "max-xl:h-auto xl:h-[calc(100vh-1rem)]",
              "pb-safe",
            )}
          >
            <div
              className="flex w-full flex-1 flex-col overflow-hidden"
              style={isMobile ? undefined : { width: sidebarWidth }}
            >
              {rightSidebar}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
