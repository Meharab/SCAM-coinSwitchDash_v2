"use client";

import { motion } from "motion/react";
import { Calendar, CreditCard, RotateCw, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features1 = [
  {
    title: "Smart Scheduling",
    desc: "An intuitive calendar that handles complex booking, buffer times, and team member rotations effortlessly.",
    icon: Calendar,
  },
  {
    title: "Seamless Payments",
    desc: "Accept every way your clients want to pay. Flat rate processing with no hidden surprises.",
    icon: CreditCard,
  },
  {
    title: "Automated Marketing",
    desc: "SMS and email campaigns that fill your empty slots and keep clients coming back.",
    icon: RotateCw,
  },
  {
    title: "Team Excellence",
    desc: "Manage payroll, commissions, and individual team member performance with transparent reporting.",
    icon: Users,
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="py-16 md:pt-32 bg-[#f5f5f2]">
      <div className="max-w-4xl mx-auto text-center  px-4">
        <h3 className="text-3xl md:text-[4rem] font-display tracking-[-0.03em] leading-[1.14] font-medium text-pretty">
          <span className="relative mr-2 md:mr-3 bg-[linear-gradient(12deg,#ff9966_20%,#ff5e62_72%)] bg-clip-text text-transparent">
            Everything
          </span>
          you need to Thrive
        </h3>
        <p className="mt-7 text-pretty text-base text-neutral-600 sm:text-lg">
          Source and attract the best-matching talent and grab their attention
          easily. We give you all the tools for hiring success.
        </p>
      </div>
      <div className="max-w-7xl mx-auto mt-24 px-4">
        <div className="flex max-md:flex-col md:items-stretch gap-8 md:gap-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features1.map((f, idx) => (
              <motion.div
                key={idx}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
              >
                <Card className="py-8 bg-white border-0 h-full">
                  <CardContent className="flex flex-col gap-6 px-6 sm:px-8">
                    <span className="bg-neutral-800 w-fit p-4 rounded-3xl">
                      <f.icon
                        className="size-7 md:size-8 text-white"
                        strokeWidth={1.5}
                      />
                    </span>
                    <div className="mt-4 lg:mt-10">
                      <h4 className="text-xl md:text-2xl text-neutral-900">
                        {f.title}
                      </h4>
                      <p className="mt-4 text-base text-neutral-600">
                        {f.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="w-full max-w-[450px]"
          >
            <div className="h-full relative md:min-h-[500px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/landing_page/spa-1.jpg"
                className="rounded-3xl w-full h-full object-cover"
                alt=""
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
