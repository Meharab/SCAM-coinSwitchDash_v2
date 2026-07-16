export function Stats() {
  const items = [
    { k: "26%", v: "more growth", desc: "Elevate Your Revenue" },
    { k: "75%", v: "rebooking rate", desc: "Maximize Your Schedule" },
    { k: "40+", v: "hours saved", desc: "Simplify Your Daily Operations" },
  ];

  return (
    <section className="py-10 md:py-16">
      <div className="mx-auto max-w-5xl px-4 text-center ">
        <h2 className="text-[2rem] md:text-6xl tracking-[-0.01em] md:tracking-[-0.03em] md:leading-[1.14] font-medium">
          The{" "}
          <span className="relative">
            All-In-One{" "}
            <span className="from-[#f3d673] to-[#ffc53d] absolute -bottom-1.5 start-0 h-1 w-full rounded-full bg-gradient-to-r"></span>
          </span>
          Solution to Book, Manage & Grow Your Business
        </h2>
        <div className="mt-20 mb-10 py-8 lg:py-10 rounded-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-8">
            {items.map((it) => (
              <div key={it.k} className="text-center">
                <p className="mb-6 text-6xl lg:mt-10 lg:text-8xl bg-[linear-gradient(12deg,#ff9966_20%,#ff5e62_72%)] bg-clip-text text-transparent">
                  {it.k}
                </p>
                <p className="font-medium text-xl lg:text-2xl text-neutral-900 capitalize">
                  {it.v}
                </p>
                <p className="text-md mt-2 text-neutral-800">{it.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
