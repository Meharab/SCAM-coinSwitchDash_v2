"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function RevealOnScroll({
  children,
  className = "animate-in fade-in slide-in-from-bottom-35 duration-700",
  threshold = 0.2,
  rootMargin = "0px 0px -10% 0px",
  once = true,
  delayMs = 0,
}) {
  const ref = useRef(null > null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once && ref.current) observer.unobserve(ref.current);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={cn(
        "opacity-0 translate-y-6",
        visible && "opacity-100 translate-y-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
