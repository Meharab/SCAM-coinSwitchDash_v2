// components/join/features-section.jsx
import React, { useRef } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const MigrateData = () => {
  const ref = useRef(null);

  const bottomAnimation = {
    initial: { y: "5%", opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 1, delay: 0.8 },
  };

  return (
    <section className="my-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-16">
        <div
          ref={ref}
          className="relative flex min-h-100 items-center justify-center overflow-hidden rounded-3xl border border-neutral-100 px-6 before:absolute before:top-84 before:-z-10 before:h-1/5 before:w-full before:rounded-full before:bg-linear-to-r before:from-[#d1f47059] before:from-8% before:via-white before:via-55% before:to-amber-100 before:to-90% before:blur-3xl"
        >
          <motion.div
            {...bottomAnimation}
            className="mx-auto flex flex-col items-center gap-6"
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <h2 className="text-3xl font-medium md:text-5xl">
                Still using outdated software?
              </h2>
              <h2 className="mt-3 text-3xl font-medium md:text-4xl">
                We’ll handle the move.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl tracking-wide">
                Stop letting outdated software slow your growth. we will
                securely transfer your client records, service menus, and future
                bookings to Zobliss all at zero cost to you.
              </p>
            </div>
            <Button
              className="text-md group relative h-12 w-fit overflow-hidden rounded-full p-1 ps-6 pe-14 transition-all duration-500 hover:ps-14 hover:pe-6"
              asChild
            >
              <Link href="/signup">
                <span className="relative z-10 transition-all duration-500">
                  Get My Free Data Transfer
                </span>
                <div className="bg-background text-foreground absolute right-1 flex h-10 w-10 items-center justify-center rounded-full transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </div>
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
