"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";

const TRACK_ENDPOINT = "/api/monitor-logs/track";

export default function MonitorLogTracker() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const startTimeRef = useRef(0);
  const pathRef = useRef(pathname);

  const canTrack =
    status === "authenticated" &&
    session?.accessToken &&
    !["client", "super_admin"].includes(session?.role) &&
    !pathname?.startsWith("/admin");

  const sendLog = useCallback((payload, useKeepAlive = false) => {
    if (!session?.accessToken) return;

    const apiBase = process.env.NEXT_PUBLIC_API_END_POINT || "";
    fetch(`${apiBase}${TRACK_ENDPOINT}`, {
      method: "POST",
      keepalive: useKeepAlive,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify(payload),
    }).catch(() => null);
  }, [session]);

  const flushCurrentPage = useCallback((useKeepAlive = false) => {
    if (!canTrack) return;

    const now = Date.now();
    const durationSeconds = Math.max(
      0,
      Math.round((now - startTimeRef.current) / 1000),
    );

    if (!pathRef.current) return;

    sendLog(
      {
        page_path: pathRef.current,
        duration_seconds: durationSeconds,
        started_at: new Date(startTimeRef.current).toISOString(),
        ended_at: new Date(now).toISOString(),
        device: navigator.platform || "Unknown",
        referrer: document.referrer || null,
      },
      useKeepAlive,
    );
  }, [canTrack, sendLog]);

  useEffect(() => {
    if (!canTrack) return;
    if (!startTimeRef.current) {
      startTimeRef.current = Date.now();
    }

    if (pathRef.current !== pathname) {
      flushCurrentPage(false);
      pathRef.current = pathname;
      startTimeRef.current = Date.now();
    }
  }, [pathname, canTrack, flushCurrentPage]);

  useEffect(() => {
    if (!canTrack) return;

    const handleBeforeUnload = () => {
      flushCurrentPage(true);
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      flushCurrentPage(true);
    };
  }, [canTrack, flushCurrentPage]);

  return null;
}
