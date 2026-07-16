import {
  CalendarCheck2,
  ChartNoAxesCombined,
  LayoutDashboard,
  SearchCheck,
} from "lucide-react";

const benefits = [
  {
    icon: SearchCheck,
    title: "Discover Top Services",
    description: "Find trusted salons and professionals near you.",
  },
  {
    icon: CalendarCheck2,
    title: "Easy Booking",
    description: "Book appointments instantly with real-time availability.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Grow Your Business",
    description:
      "Get discovered by new clients and manage everything in one place.",
  },
  {
    icon: LayoutDashboard,
    title: "All-in-One Platform",
    description: "Bookings, payments, and customer management in one system.",
  },
];

const stats = [
  {
    value: "1,000+",
    label: "bookings completed",
  },
  {
    value: "100+",
    label: "businesses onboarded",
  },
  {
    value: "2,500+",
    label: "customers served",
  },
];

const primaryStat = {
  value: "1,000+",
  label: "bookings completed on Zobliss",
};

function BenefitBlock({ benefit }) {
  const Icon = benefit.icon;

  return (
    <article className="rounded-xl border border-neutral-200 bg-white p-6">
      <span className="bg-fe-primary/10 text-fe-primary flex size-10 items-center justify-center rounded-lg">
        <Icon className="size-4.5" aria-hidden="true" />
      </span>
      <h3 className="mt-6 text-lg font-semibold text-neutral-950">
        {benefit.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-neutral-600">
        {benefit.description}
      </p>
    </article>
  );
}

function StatBlock({ stat }) {
  return (
    <div className="text-center">
      <p className="text-fe-primary text-2xl font-semibold tracking-normal md:text-3xl">
        {stat.value}
      </p>
      <p className="mt-2 text-sm font-medium text-neutral-500">{stat.label}</p>
    </div>
  );
}

export function ZoblissHighlightsSection() {
  return (
    <section className="bg-[#fbfaf8] px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-[1390px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold text-neutral-950 md:text-3xl">
            Why choose Zobliss
          </h2>
          <p className="mt-3 text-sm leading-6 text-neutral-600 md:text-base">
            Everything you need to discover, book, and grow in one platform.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl text-center md:mt-20">
          <p className="text-fe-primary text-5xl leading-none font-semibold tracking-normal md:text-7xl lg:text-8xl">
            {primaryStat.value}
          </p>
          <p className="mt-5 text-xl leading-8 font-semibold text-neutral-950 md:text-2xl">
            {primaryStat.label}
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl border-t border-neutral-200 pt-10 md:mt-14 md:pt-12">
          <div className="grid gap-8 sm:grid-cols-3">
            {stats.map((stat) => (
              <StatBlock key={stat.label} stat={stat} />
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-7">
          {benefits.map((benefit) => (
            <BenefitBlock key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  );
}
