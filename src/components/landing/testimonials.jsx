"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const quotes = [
  {
    quote:
      "Zobliss makes running my spa much easier. I no longer have to juggle separate tools for booking, payments, and marketing; having everything centralized is a game-changer.",
    author: "Stephanie Egger",
    role: "Owner, Serenity Wellness Spa",
    avatar:
      "https://images.shadcnspace.com/assets/profiles/testimonial-user-2.png",
  },
  {
    quote:
      "Every time I use the Zobliss automated marketing tools, I see a direct spike in my calendar. The return on investment for my salon has been absolutely worth it.",
    author: "Conrad Geske",
    role: "Studio Manager",
    avatar:
      "https://images.shadcnspace.com/assets/profiles/testimonial-user.png",
  },
  {
    quote:
      "The way Zobliss handles online booking and automated reminders helped us reduce no-shows significantly. It allowed us to focus on our clients and build the amazing team we have today.",
    author: "Nils Feigenwinter",
    role: "Founder, Luxe MedSpa",
    avatar:
      "https://images.shadcnspace.com/assets/profiles/testimonial-user.png",
  },
];

export function Testimonials() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      className="relative py-24 md:py-16 overflow-hidden"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto sm:px-16 px-4 pt-12">
        <div className="">
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -40 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
            className="flex flex-col gap-3"
          >
            <h2 className="sm:text-5xl text-xl leading-none font-medium tracking">
              Success Stories
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
            className="pt-12 pb-8"
          >
            <Carousel>
              <CarouselContent>
                {quotes.map((testimonial, index) => (
                  <CarouselItem key={index}>
                    <div className="grid grid-cols-12 gap-6 items-center">
                      <div className="lg:col-span-8 col-span-12 flex sm:flex-row flex-col sm:gap-10 gap-6 lg:pe-12">
                        <div className="shrink-0 flex items-start">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="https://images.shadcnspace.com/assets/svgs/icon-quote.svg"
                            alt="muted quote"
                            className="dark:hidden"
                          />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="https://images.shadcnspace.com/assets/svgs/icon-quote-white.svg"
                            alt="muted quote"
                            className="hidden dark:block"
                          />
                        </div>
                        <div className="flex flex-col gap-12">
                          <p className="sm:text-4xl text-xl text-neutral-800 font-light">
                            {testimonial.quote}
                          </p>
                          <div>
                            <p className="text-base font-medium">
                              {testimonial.author}
                            </p>
                            <p className="text-md text-neutral-700">
                              {testimonial.role}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="md:col-span-4 col-span-12">
                        <div className="rounded-xl overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.author}
                            width={500}
                            height={500}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className={"-top-20 left-auto right-12"} />
              <CarouselNext className={"-top-20 right-0"} />
            </Carousel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
