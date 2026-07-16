import Image from "next/image";

export function LogosStrip() {
  const logos = [
    { alt: "Burger King", src: "/images/landing_page/burger-king-logo.svg" },
    { alt: "Radisson", src: "/images/landing_page/radisson-logo-1024x452.png" },
    { alt: "Babbel", src: "/images/landing_page/frame-742@2x.webp" },
    { alt: "ZARA", src: "/images/landing_page/zara_logo.svg-1024x431.png" },
    { alt: "dominos", src: "/images/landing_page/dominos-logo-1024x226.webp" },
    {
      alt: "Tripadvisor",
      src: "/images/landing_page/tripadvisor-logo-vector-png-trip-advisor-logo-png-720.png",
    },
  ];
  return (
    <section className="my-12">
      <div className="mx-auto max-w-7xl px-4 pb-8 flex flex-col md:flex-row items-center gap-4">
        <div className="md:px-4 py-3 md:min-w-md">
          <p className="text-center text-base font-medium tracking-wide text-neutral-900">
            Trusted by over 100,000 businesses worldwide
          </p>
        </div>
        <div className="mt-2 flex-1 max-w-full flex overflow-hidden relative sec_slider">
          <div className="flex animate-moveSlideshowL">
            {logos.map((l) => (
              <div
                key={l.alt}
                className="shrink-0 w-[200px] h-[120px] flex items-center justify-center"
              >
                <Image
                  src={l.src || "/placeholder.svg"}
                  height={120}
                  width={200}
                  alt={`${l.alt} logo`}
                  className="max-w-3/4 max-h-[52%] h-auto w-auto grayscale"
                />
              </div>
            ))}
          </div>
          <div className="flex animate-moveSlideshowL">
            {logos.map((l) => (
              <div
                key={l.alt}
                className="shrink-0 w-[200px] h-[120px] flex items-center justify-center"
              >
                <Image
                  src={l.src || "/placeholder.svg"}
                  height={120}
                  width={200}
                  alt={`${l.alt} logo`}
                  className="max-w-3/4 max-h-[52%] h-auto w-auto grayscale"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
