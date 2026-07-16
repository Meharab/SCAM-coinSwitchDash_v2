"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import RotatingText from "@/components/ui/RotatingText";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { trackButtonClick } from "@/lib/gtag";

function Rating({ label, value, image }) {
  return (
    <div className="m-4 flex items-center">
      <div className="h-5 w-5 me-2">
        <Image
          src={image}
          alt={label}
          height={34}
          width={33}
          className="w-full h-full object-contain"
        />
      </div>
      <div className="text-md text-neutral-900">
        <span className="font-medium">{value}</span> rating on {label}
      </div>
    </div>
  );
}

export function Hero() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleSignupRedirect = (event) => {
    event.preventDefault();

    const trimmedEmail = email.trim();
    const signupUrl = trimmedEmail
      ? `/signup?email=${encodeURIComponent(trimmedEmail)}`
      : "/signup";

    trackButtonClick("hero_try_it_free", {
      location: "landing_hero",
      has_email: Boolean(trimmedEmail),
    });

    router.push(signupUrl);
  };

  return (
    <section className="relative bg-[#efecea]">
      <div className="mx-auto px-4 py-16 md:py-15 text-center">
        <div className="">
          <div className="mx-auto mt-16">
            <h1 className="font-display text-4xl font-medium text-neutral-900 md:text-6xl xl:text-7xl xl:leading-[1.15]">
              <span>Everything you need to power your</span>
              <div className="relative max-w-xl mx-auto">
                <RotatingText
                  text={[
                    "salon & spa",
                    "hair & styling",
                    "skincare & facials",
                    "nails & massage",
                  ]}
                />
                <span className="from-[#f3d673] to-[#ffc53d] absolute -bottom-1.5 start-0 left-1/5 h-1 w-2/3 rounded-full bg-gradient-to-r"></span>
              </div>
            </h1>
          </div>
          <div className="mx-auto max-w-225">
            <p className="mt-5 text-pretty text-base text-neutral-800 sm:text-2xl animate-in fade-in duration-500 slide-in-from-bottom-6">
              Booking, payments, automations, and more. Enjoy a complete
              platform that is fast, beautiful, intuitive, and works on any
              device.
            </p>
            <form
              onSubmit={handleSignupRedirect}
              className="mt-15 mb-4 flex justify-center gap-3 mx-auto max-w-130"
            >
              <div className="flex-1 flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="min-w-62.5 min-h-12 p-3 text-[15px] leading-5.25 rounded-xl bg-[rgba(17,17,13,0.05)] text-[rgb(17,17,13)]  shadow-[inset_0px_0px_0px_1px_rgba(17,17,13,0.47)]"
                  placeholder="Enter email"
                  autoComplete="email"
                />
                <span className="text-md text-neutral-600">
                  No credit card required. Setup takes less than 2 minutes.
                </span>
              </div>
              <div>
                <Button
                  type="submit"
                  className="bg-fe-primary text-white font-medium min-h-12 hidden md:inline-flex  hover:ring-fe-primary/50 hover:fe-primary hover:ring-4 py-2.5 h-auto px-6 animate-in fade-in duration-500 slide-in-from-bottom-8"
                >
                  Try it for free
                </Button>
              </div>
            </form>
          </div>
        </div>
        <div className="mt-15 flex flex-col md:flex-row items-center justify-center gap-0 md:gap-4 animate-in fade-in duration-600 slide-in-from-bottom-8">
          <Rating
            label="Capterra"
            value="4.6"
            image={
              "https://cdn-public-assets.join.com/2024/04/7d4519c2-home-rating-1.webp"
            }
          />
          <Rating
            label="G2"
            value="4.4"
            image={
              "https://cdn-public-assets.join.com/2024/04/c8854e5a-home-rating-2.webp"
            }
          />
          <Rating
            label="GetApp"
            value="4.6"
            image={
              "https://cdn-public-assets.join.com/2024/04/92895fd7-home-rating-3.webp"
            }
          />
        </div>
      </div>
    </section>
  );
}
