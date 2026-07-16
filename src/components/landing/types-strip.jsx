import { Marquee } from "@/components/ui/Marquee";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
export const logos = [
  {
    alt: "Hair salons",
    src: "/images/landing_page/types/1.jpg",
    href: "/business-types/hair-salons",
  },
  {
    alt: "Barbershop",
    src: "/images/landing_page/types/2.jpg",
    href: "/business-types/barbershops",
  },
  {
    alt: "Nail studios",
    src: "/images/landing_page/types/3.jpg",
    href: "/business-types/nail-studios",
  },
  {
    alt: "Spa",
    src: "/images/landing_page/types/4.jpg",
    href: "/business-types/spas",
  },
  {
    alt: "Medspas",
    src: "/images/landing_page/types/5.jpg",
    href: "/business-types/med-spas",
  },
  {
    alt: "Tattoo & piercing",
    src: "/images/landing_page/types/7.jpg",
    href: "/business-types/tattoo-piercing",
  },
  {
    alt: "Massage & bodywork",
    src: "/images/landing_page/types/6.jpg",
    href: "/business-types/massage",
  },
  {
    alt: "Makeup artist",
    src: "/images/landing_page/types/8.jpg",
    href: "/business-types/makeup-artists",
  },
  {
    alt: "Hair removal",
    src: "/images/landing_page/types/9.jpg",
    href: "/business-types/hair-removal",
  },
  {
    alt: "Lash & Brow",
    src: "/images/landing_page/types/10.jpg",
    href: "/business-types/brow-lash",
  },
  {
    alt: "Tanning center",
    src: "/images/landing_page/types/11.jpg",
    href: "/business-types/tanning",
  },
];
export function TypesStrip() {
  return (
    <section className="relative bg-neutral-900 pt-18 pb-18">
      <div className="absolute inset-0 bg-[radial-gradient(115%_115%_at_50%_100%,#171717_10%,transparent_100%)]"></div>

      <h2 className="relative mx-auto max-w-4xl text-center text-4xl leading-[98%] tracking-[-0.03em] text-white md:text-[4.5rem]">
        Built for every kind of
      </h2>
      <h2 className="relative mx-auto max-w-5xl text-center text-4xl leading-[98%] tracking-[-0.03em] text-white md:text-[4.5rem]">
        beauty & bodywork professional
        <span className="absolute right-32 -bottom-1.5 h-1 w-1/3 rounded-full bg-gradient-to-r from-[#f3d673] to-[#ffc53d] md:right-8"></span>
      </h2>
      <div className="my-38">
        <Marquee
          pauseOnHover={true}
          repeat={11}
          duration={"70s"}
          className="p-0"
        >
          {logos.map((brand, index) => (
            <Link
              href={brand.href}
              className="group relative mx-6 max-w-[22rem] rounded-3xl"
              key={index}
            >
              <div className="max-h-[28rem] overflow-hidden rounded-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brand.src}
                  alt={brand.alt}
                  className="h-[28rem] w-[22rem] object-cover transition-transform delay-100 duration-300 ease-in-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 z-10 flex w-full flex-col justify-end rounded-3xl bg-gradient-to-t from-black from-[-5%] to-transparent to-20% bg-cover bg-center bg-no-repeat">
                <div className="flex flex-row items-center justify-between gap-2 text-white lg:px-6 lg:pb-4">
                  <p className="mb-1 text-2xl font-semibold">{brand.alt}</p>
                  <div className="hidden rounded-full bg-white p-2 group-hover:inline-block">
                    <ArrowRight className="size-5 text-neutral-900" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </Marquee>
      </div>
      <div className="mx-auto max-w-5xl">
        <h2 className="relative mx-auto max-w-6xl text-center text-5xl leading-[88%] font-semibold text-white uppercase md:text-[5rem] md:tracking-[-0.03em]">
          A World of Beauty Right at Your Door
        </h2>
        <p className="relative mt-18 px-4 text-center text-lg leading-relaxed text-white">
          Simplify how businesses schedule, manage, and grow their network of
          expert service providers
        </p>
        <div className="mt-10 flex justify-center">
          <Button
            className="h-11 bg-white text-neutral-900"
            style={{ "--primary": "#ffffff 0" }}
            variant="gradient"
            asChild
          >
            <Link href="/signup">Try it for free</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
