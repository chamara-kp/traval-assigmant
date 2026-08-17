import Logo from "./Logo";

const COLS = [
  {
    title: "Explore",
    links: [
      { label: "Round Tours", href: "#services" },
      { label: "Wildlife Safaris", href: "#services" },
      { label: "Destinations", href: "#destinations" },
      { label: "Reviews", href: "#reviews" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Why Kumbuk Trails", href: "#why-us" },
      { label: "Plan My Trip", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-parchment">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-16 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10">
          <div>
            <Logo variant="light" />
            <p className="text-parchment/60 text-sm leading-relaxed mt-5 max-w-xs">
              Private tours, day trips, and wildlife safaris across Sri Lanka —
              planned by local guides, run by one small team.
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-sand mb-4">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-parchment/70 text-sm hover:text-parchment transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-sand mb-4">Reach Us</h3>
            <ul className="space-y-3 text-sm text-parchment/70">
              <li>+94 77 100 2244</li>
              <li>hello@kumbuktrails.com</li>
              <li>Colombo &amp; Kandy, Sri Lanka</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-parchment/12 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-parchment/50 text-xs">© {new Date().getFullYear()} Kumbuk Trails. All rights reserved.</p>
          <p className="text-parchment/50 text-xs">Fictional agency, built for a design assessment.</p>
        </div>
      </div>
    </footer>
  );
}
