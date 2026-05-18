export default function WhoLivesHere() {
  return (
    <section className="bg-forest text-bone py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-brass">
          Who lives here
        </p>

        <blockquote className="mt-10">
          <span
            aria-hidden="true"
            className="block font-serif text-6xl md:text-7xl leading-none text-bone/80"
          >
            &ldquo;
          </span>
          <p className="mt-4 font-serif italic text-3xl md:text-4xl leading-snug text-bone">
            Our residents are early-career professionals who could pay $600 a week for
            a studio in a tower, and have decided they would rather live in a real home,
            on a real street, with people they actually like.
          </p>
        </blockquote>

        <p className="mt-10 mx-auto max-w-2xl font-sans text-base text-bone/80 leading-relaxed">
          We curate for compatibility, not for income alone. A short conversation tells
          us more than a payslip ever will.
        </p>
      </div>
    </section>
  );
}
