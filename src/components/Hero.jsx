export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1751247026229-518bfec9b5e6?auto=format&fit=crop&w=2000&q=75"
        alt="Sigiriya rock fortress rising above misty jungle at sunset, Sri Lanka"
        className="absolute inset-0 w-full h-full object-cover"
        fetchpriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-inkdeep via-inkdeep/70 to-inkdeep/20" aria-hidden="true" />
      <div className="absolute inset-0 bg-inkdeep/25" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 pb-16 pt-32 md:py-20 w-full">
        <div className="max-w-2xl fade-up">
          <p className="text-sand font-bold tracking-[0.25em] uppercase text-xs md:text-sm mb-5">
            Private Sri Lanka Tours &amp; Safaris
          </p>
          <h1 className="font-display text-parchment text-[2.6rem] leading-[1.05] sm:text-6xl md:text-[4.2rem] font-semibold tracking-tight">
            Sri Lanka,
            <br />
            <span className="italic font-normal text-sand">off the postcard.</span>
          </h1>
          <p className="mt-6 text-parchment/85 text-base md:text-lg max-w-lg leading-relaxed">
            Round tours, day trips, and wildlife safaris planned by people who grew up
            on this island — not a call centre. One point of contact, from the airport
            gate to the last sunset.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#services"
              className="inline-flex items-center px-7 py-3.5 rounded-full bg-clay text-parchment font-bold text-sm hover:bg-clayDark transition-colors"
            >
              See Our Tours
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-7 py-3.5 rounded-full border-2 border-parchment/70 text-parchment font-bold text-sm hover:bg-parchment hover:text-ink transition-colors"
            >
              Build My Itinerary
            </a>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {[
              ["600+", "Travellers guided"],
              ["4.9★", "Average rating"],
              ["24/7", "On-trail support"],
            ].map(([stat, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-2xl md:text-3xl text-parchment font-semibold">{stat}</dd>
                <dd className="text-parchment/70 text-xs uppercase tracking-wider mt-0.5">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
