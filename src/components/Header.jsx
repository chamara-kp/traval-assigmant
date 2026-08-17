import { useState, useEffect } from "react";
import Logo from "./Logo";

const NAV = [
  { label: "Tours", href: "#services" },
  { label: "Safaris", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Destinations", href: "#destinations" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-parchment/95 backdrop-blur shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between">
        <a href="#top" className="shrink-0" aria-label="Kumbuk Trails home">
          <Logo variant={scrolled ? "dark" : "light"} />
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm font-semibold tracking-wide transition-colors ${
                scrolled ? "text-ink hover:text-clay" : "text-parchment hover:text-sand"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className={`hidden lg:inline-flex items-center px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
            scrolled ? "bg-clay text-parchment hover:bg-clayDark" : "bg-sand text-charcoal hover:bg-white"
          }`}
        >
          Plan My Trip
        </a>

        <button
          className="lg:hidden p-2 rounded-md"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={scrolled || open ? "#1F3B2C" : "#F6F1E4"} strokeWidth="2.2" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden bg-parchment border-t border-ink/10 px-5 py-5 flex flex-col gap-4" aria-label="Mobile">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-base font-semibold text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex justify-center items-center px-5 py-3 rounded-full text-sm font-bold bg-clay text-parchment"
          >
            Plan My Trip
          </a>
        </nav>
      )}
    </header>
  );
}
