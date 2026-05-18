import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[88vh] lg:min-h-screen flex items-end overflow-hidden"
    >
      <Image
        src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80"
        alt="A warm Toorak living room with linen sofas, brass lamps, art on plaster walls and afternoon light spilling onto an oak floor."
        fill
        priority
        sizes="100vw"
        className="object-cover -z-10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/35 to-black/65"
      />

      <div className="mx-auto w-full max-w-6xl px-6 lg:px-10 pt-40 pb-24">
        <h1 className="max-w-5xl">
          <span className="block font-serif font-light italic text-bone text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
            A Toorak address,
          </span>
          <span className="block font-serif font-medium text-bone text-5xl md:text-7xl lg:text-8xl leading-[0.95] mt-2">
            designed interiors, and housemates you&rsquo;d actually choose.
          </span>
        </h1>

        <p className="mt-8 max-w-xl font-sans text-base md:text-lg text-bone/85 leading-relaxed">
          For the price of a studio in a tower. Curated share housing in Toorak 3142.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <a
            href="#register"
            className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-medium text-bone hover:bg-brass transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Register interest
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center rounded-full border border-bone/70 bg-transparent px-6 py-3 text-sm font-medium text-bone hover:bg-bone hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            How it works
          </a>
        </div>
      </div>
    </section>
  );
}
