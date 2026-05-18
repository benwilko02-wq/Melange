"use client";

import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "#houses", label: "The Houses" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    // Move focus into the panel for keyboard and screen-reader users.
    firstMobileLinkRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const shellClasses = scrolled
    ? "bg-bone text-ink border-b border-bone-dark"
    : "bg-transparent text-bone border-b border-transparent";

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${shellClasses}`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a
          href="#top"
          className="font-serif tracking-tight text-lg lg:text-xl"
        >
          The Toorak Collective
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-brass transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#register"
            className="inline-flex items-center rounded-full bg-forest px-4 py-2 text-sm text-bone hover:bg-ink transition-colors"
          >
            Register interest
          </a>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href="#register"
            className="inline-flex items-center rounded-full bg-forest px-3 py-1.5 text-xs text-bone hover:bg-ink transition-colors"
          >
            Register interest
          </a>
          <button
            ref={toggleButtonRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-current"
          >
            {open ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                width="18"
                height="18"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 6l12 12M18 6L6 18"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                width="18"
                height="18"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav-panel"
          className="md:hidden bg-bone text-ink border-t border-bone-dark"
        >
          <nav className="mx-auto max-w-7xl px-6 lg:px-10 py-4 flex flex-col gap-4 text-sm">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                ref={index === 0 ? firstMobileLinkRef : undefined}
                href={link.href}
                onClick={() => setOpen(false)}
                className="hover:text-brass"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
