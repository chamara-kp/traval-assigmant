const POINTS = [
  {
    title: "Local guides, not contractors",
    desc: "Every guide has run their route for years and is on our team directly — no reselling a stranger's van.",
  },
  {
    title: "One quoted price",
    desc: "Fuel, park fees, and driver costs are in the number we send you. Nothing new appears on day three.",
  },
  {
    title: "24/7 while you're on-trail",
    desc: "A direct line to your coordinator for the length of your trip, not just office hours in Colombo.",
  },
  {
    title: "Small groups by default",
    desc: "Most tours run private or capped at six travellers, so the pace stays yours to set.",
  },
  {
    title: "Free rebooking",
    desc: "Flights shift and weather turns — reschedule any tour up to 48 hours out at no charge.",
  },
  {
    title: "Routes that give back",
    desc: "We work with community-run guesthouses and park trackers first, before large operators.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-parchment">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
          <div>
            <p className="text-clay font-bold tracking-[0.2em] uppercase text-xs mb-4">Why Kumbuk Trails</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-tight">
              The parts of a trip that go wrong elsewhere — sorted before you land.
            </h2>
            <p className="mt-5 text-charcoal/75 leading-relaxed max-w-md">
              Most complaints about Sri Lanka tours trace back to the same handful of
              things. We built the business around fixing them.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-9">
            {POINTS.map((p, i) => (
              <div key={p.title} className="flex gap-4">
                <span className="font-display text-clay/50 text-2xl font-semibold leading-none pt-0.5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-semibold text-ink text-[1.05rem]">{p.title}</h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed mt-1.5">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
