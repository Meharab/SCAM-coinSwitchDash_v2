"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Star,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const benefits = [
  "Get discovered by local customers",
  "Manage bookings & payments",
  "Grow your revenue effortlessly",
];

function TrustLine() {
  return (
    <div className="flex flex-col items-center gap-1.5 text-sm font-medium text-neutral-700 sm:flex-row sm:gap-2 lg:items-start">
      <span className="text-fe-primary flex pt-0.5" aria-hidden="true">
        {[...Array(5)].map((_, index) => (
          <Star key={index} className="size-3.5 fill-current" />
        ))}
      </span>
      <span>Thousands of businesses trust Zobliss to grow every day</span>
    </div>
  );
}

function MarketplaceVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] md:max-w-[480px] lg:max-w-[580px]">
      <div className="overflow-hidden rounded-3xl border border-white/80 bg-white shadow-[0_24px_70px_rgba(42,47,46,0.16)]">
        <Image
          src="/salon-hero.png"
          alt="Spa professional preparing a treatment room"
          width={1024}
          height={1024}
          sizes="(min-width: 1024px) 42vw, (min-width: 768px) 46vw, 100vw"
          className="aspect-[4/3] w-full object-cover object-[55%_45%]"
          priority={false}
        />
      </div>

      <div className="absolute top-6 right-6 hidden rounded-2xl border border-neutral-200 bg-white/95 px-4 py-3 shadow-[0_18px_45px_rgba(42,47,46,0.14)] md:block">
        <div className="flex items-center gap-3">
          <span className="bg-fe-primary/10 text-fe-primary flex size-9 items-center justify-center rounded-full">
            <CalendarCheck2 className="size-5" />
          </span>
          <div>
            <p className="text-xs font-medium text-neutral-500">Today</p>
            <p className="text-sm font-semibold text-neutral-900">
              12 appointments
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-6 hidden w-[230px] rounded-2xl border border-neutral-200 bg-white/95 p-4 shadow-[0_18px_45px_rgba(42,47,46,0.14)] md:block">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-neutral-500">Revenue</p>
            <p className="text-lg font-semibold text-neutral-900">+24%</p>
          </div>
          <span className="bg-fe-primary/10 text-fe-primary flex size-9 items-center justify-center rounded-full">
            <TrendingUp className="size-5" />
          </span>
        </div>
        <div className="flex h-14 items-end gap-1.5">
          {["h-6", "h-8", "h-5", "h-9", "h-10", "h-12"].map((height) => (
            <span
              key={height}
              className={`${height} bg-fe-primary/70 flex-1 rounded-t-md`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ForBusinessSection() {
  return (
    <section className="bg-linear-to-br from-[#efecea] via-[#fff7f3] to-white px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-[1390px]">
        <div className="grid items-center gap-12 md:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">
            <h2 className="font-display text-4xl leading-[1.08] font-medium text-neutral-900 md:text-5xl xl:text-[56px] xl:leading-[1.12]">
              Get more clients with Zobliss
            </h2>
            <p className="mt-5 text-base leading-7 text-pretty text-neutral-800 sm:text-xl">
              Join Zobliss and get discovered by customers searching for
              services near you. Manage bookings, grow your revenue, and run
              your business all in one place.
            </p>
            <ul className="mt-6 grid gap-3 text-left text-base font-medium text-neutral-800 sm:grid-cols-1">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="text-fe-primary size-5 shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <TrustLine />
            </div>
            <Button
              asChild
              className="bg-fe-primary hover:ring-fe-primary/40 mt-5 h-[52px] w-full rounded-xl px-7 text-base font-medium text-white shadow-[0_12px_28px_rgba(255,105,45,0.18)] transition-[transform,box-shadow,color] hover:scale-[1.02] hover:shadow-[0_16px_36px_rgba(255,105,45,0.24)] hover:ring-4 sm:w-auto"
            >
              <Link href="/">
                List your business
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <MarketplaceVisual />
        </div>
      </div>
    </section>
  );
}
