const ITEMS = [
  {
    n: "01",
    title: "Private furnished room",
    body: "Your own door, your own bed. Quality linen, blockout blinds, fast wifi at the desk.",
  },
  {
    n: "02",
    title: "Designed common spaces",
    body: "Living, kitchen and outdoor designed end to end. Not student leftovers.",
  },
  {
    n: "03",
    title: "All bills + wifi + cleaning",
    body: "One weekly figure covers electricity, gas, water, internet, and a regular clean of common areas.",
  },
  {
    n: "04",
    title: "Vetted housemates",
    body: "We curate for the home, not just the room. Compatibility matters more than who applied first.",
  },
  {
    n: "05",
    title: "Flexible terms",
    body: "Lease lengths from three months. Stay six, stay two years, just tell us.",
  },
  {
    n: "06",
    title: "Toorak postcode 3142",
    body: "Tram on Toorak Road, ten minutes to the CBD, the Yarra at the back door.",
  },
];

export default function Proposition() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-forest">
          What you get
        </p>
        <h2 className="mt-6 font-serif text-4xl md:text-5xl text-ink max-w-3xl leading-tight">
          Move-in ready, top to bottom.
        </h2>

        <ul className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
          {ITEMS.map((item) => (
            <li key={item.n}>
              <p className="font-serif text-2xl text-forest">{item.n}</p>
              <h3 className="mt-3 font-serif text-2xl text-ink leading-snug">
                {item.title}
              </h3>
              <p className="mt-3 font-sans text-base text-ink/75 leading-relaxed">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
