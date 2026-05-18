const FAQS = [
  {
    q: "How is this different from Flatmates.com.au?",
    a: "Flatmates is a marketplace. We are a curated operator. We take the lease, design the home, vet the residents, and include the bills. You meet a finished house, not a gamble.",
  },
  {
    q: "What is the lease length?",
    a: "Minimum three months, with month-to-month options after that. Tell us what you need and we will work with it.",
  },
  {
    q: "Are bills really all included?",
    a: "Yes. Electricity, gas, water, high-speed internet and a regular clean of common areas are all in your weekly rent. No reconciliations, no surprise invoices.",
  },
  {
    q: "Do I get to meet housemates first?",
    a: "Always. We organise an introduction over coffee or a video call before anyone signs anything. The house has a say.",
  },
  {
    q: "What about parking?",
    a: "Off-street parking varies by house. We list it honestly on each home, and Toorak is well served by tram, train and bike.",
  },
  {
    q: "Can I bring a pet?",
    a: "Sometimes. It depends on the house, the existing residents, and the landlord. Ask us.",
  },
  {
    q: "Can I bring my own furniture?",
    a: "Bedrooms come fully furnished. If you would rather use your own bed or desk, we can store ours. Common areas stay as designed.",
  },
  {
    q: "Who owns the houses?",
    a: "Private landlords across Toorak. We hold the head lease and operate the property end to end, which is why the experience stays consistent.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-forest">
          Questions, answered
        </p>
        <h2 className="mt-6 font-serif text-4xl md:text-5xl text-ink leading-tight">
          What people ask before they apply.
        </h2>

        <div className="mt-12">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group border-b border-ink/15 py-6"
            >
              <summary className="flex items-center justify-between gap-6 cursor-pointer list-none font-serif text-xl text-ink [&::-webkit-details-marker]:hidden [&::marker]:hidden">
                <span>{item.q}</span>
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  width="20"
                  height="20"
                  className="shrink-0 text-ink/60 transition-transform duration-200 group-open:rotate-180"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 9l6 6 6-6"
                  />
                </svg>
              </summary>
              <p className="mt-4 font-sans text-base text-ink/75 leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
