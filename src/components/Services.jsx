import TrailDivider from "./TrailDivider";

const ICONS = {
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9l-2 5-5 2 2-5 5-2z" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
    </>
  ),
  paw: (
    <>
      <ellipse cx="12" cy="15" rx="4.5" ry="4" />
      <circle cx="6.5" cy="8.5" r="1.6" />
      <circle cx="10.5" cy="6" r="1.6" />
      <circle cx="14.5" cy="6" r="1.6" />
      <circle cx="17.5" cy="8.5" r="1.6" />
    </>
  ),
  plane: (
    <path d="M3 13l7-2 4-8 2 1-2 8 6 2v2l-6-1-3 5-2-1 1-5-7-1v-2z" />
  ),
  car: (
    <>
      <path d="M4 16V12l2-5h12l2 5v4" />
      <path d="M4 16h16" />
      <circle cx="7.5" cy="16.5" r="1.7" />
      <circle cx="16.5" cy="16.5" r="1.7" />
    </>
  ),
  map: (
    <>
      <path d="M9 4L4 6v14l5-2 6 2 5-2V4l-5 2-6-2z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),
};

const SERVICES = [
  {
    icon: "compass",
    title: "Round Tours",
    desc: "7 to 14 day loops through the highlands, coast, and cultural triangle — paced so nothing feels rushed.",
    tag: "From $85 / day",
  },
  {
    icon: "sun",
    title: "Day Tours",
    desc: "Single-day trips out of Colombo, Kandy, or Galle for travellers short on time but not curiosity.",
    tag: "From $55 / day",
  },
  {
    icon: "paw",
    title: "Wildlife Safaris",
    desc: "Yala, Udawalawe, Wilpattu, and Minneriya with trackers who know which waterhole to wait at.",
    tag: "From $70 / safari",
  },
  {
    icon: "plane",
    title: "Airport Transfers",
    desc: "Air-conditioned pickups timed to your actual landing, tracked flight delays included.",
    tag: "From $30 / transfer",
  },
  {
    icon: "car",
    title: "Private Transportation",
    desc: "A driver and vehicle for the length of your stay — no shared shuttles, no fixed schedules.",
    tag: "From $45 / day",
  },
  {
    icon: "map",
    title: "Custom Packages",
    desc: "Tell us your dates and interests; we build the route, the stays, and the pace around it.",
    tag: "Quoted per trip",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-inkdeep">
      <TrailDivider tone="sand" />
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-xl mb-14">
          <p className="text-sand font-bold tracking-[0.2em] uppercase text-xs mb-4">What We Run</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-parchment leading-tight">
            Six ways to see the island, none of them generic.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group bg-parchment/[0.04] border border-parchment/12 rounded-2xl p-7 hover:bg-parchment/[0.08] hover:border-sand/40 transition-colors"
            >
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#E8B94C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {ICONS[s.icon]}
              </svg>
              <h3 className="font-display text-xl text-parchment font-semibold mt-5">{s.title}</h3>
              <p className="text-parchment/65 text-sm leading-relaxed mt-2.5">{s.desc}</p>
              <p className="text-sand text-xs font-bold uppercase tracking-wider mt-5">{s.tag}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
