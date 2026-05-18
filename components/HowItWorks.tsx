const STEPS = [
  {
    n: "01",
    title: "Apply",
    body: "Tell us who you are and what you are looking for. The form below takes two minutes.",
  },
  {
    n: "02",
    title: "Meet the house",
    body: "We shortlist a home and introduce you to the existing residents over a coffee or a video call.",
  },
  {
    n: "03",
    title: "Move in",
    body: "Furnished, bills sorted, wifi up. Bring a suitcase.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-forest">
          How it works
        </p>
        <h2 className="mt-6 font-serif text-4xl md:text-5xl text-ink max-w-3xl leading-tight">
          Three steps. No queue at an open house.
        </h2>

        <ol className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {STEPS.map((step) => (
            <li key={step.n}>
              <p className="font-serif text-7xl text-brass leading-none">
                {step.n}
              </p>
              <h3 className="mt-6 font-serif text-2xl text-ink leading-snug">
                {step.title}
              </h3>
              <p className="mt-3 font-sans text-base text-ink/75 leading-relaxed">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
