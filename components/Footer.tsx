export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-bone py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col gap-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <span className="font-serif text-xl tracking-tight">
            The Toorak Collective
          </span>
          <p className="text-sm text-bone/80">
            Own a property in Toorak?{" "}
            <a
              href="mailto:hello@toorakcollective.com.au"
              className="underline underline-offset-4 hover:text-brass"
            >
              hello@toorakcollective.com.au
            </a>
          </p>
        </div>

        <div className="border-t border-bone/15" />

        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-xs text-bone/60">
          <span>{`\u00A9 ${year} The Toorak Collective`}</span>
          <span>ABN 00 000 000 000</span>
        </div>
      </div>
    </footer>
  );
}
