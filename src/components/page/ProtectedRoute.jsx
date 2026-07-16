"use client";

import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import InlineLoader from "@/components/ui/InlineLoader";

export function ProtectedRoute({ children }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "loading") return; // Do nothing while loading
    if (!session) {
      // Client hub routes have their own login screen; everything else
      // belongs to the business login.
      return router.push(
        pathname?.startsWith("/client-hub")
          ? `/login/client?redirectTo=${encodeURIComponent(pathname)}`
          : "/login",
      );
    }

    const shouldBypassOnboarding = session?.role === "super_admin";
    if (
      !shouldBypassOnboarding &&
      session?.is_setup_completed === false &&
      pathname !== "/onboarding"
    ) {
      return router.replace("/onboarding");
    }

    if (session?.is_setup_completed === true && pathname === "/onboarding") {
      return router.replace("/calendar");
    }
  }, [session, status, router, pathname]);

  const shouldBypassOnboarding = session?.role === "super_admin";
  if (
    status === "loading" ||
    !session ||
    (!shouldBypassOnboarding &&
      session &&
      session.is_setup_completed === false &&
      pathname !== "/onboarding") ||
    (session?.is_setup_completed === true && pathname === "/onboarding")
  ) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        <InlineLoader className="min-h-0 py-0" />
      </div>
    );
  }

  return session ? <>{children}</> : null;
}
