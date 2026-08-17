import TrailDivider from "./TrailDivider";

export default function About() {
  return (
    <section className="bg-parchment">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="relative order-2 md:order-1">
          <div className="rounded-[2rem] overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1674556275226-47b6b393d623?auto=format&fit=crop&w=1200&q=75"
              alt="A herd of wild elephants grazing on open grassland in Udawalawe National Park, Sri Lanka"
              className="w-full h-[420px] md:h-[480px] object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-clay text-parchment rounded-2xl px-6 py-5 shadow-lg hidden sm:block max-w-[220px]">
            <p className="font-display text-2xl font-semibold leading-none">11</p>
            <p className="text-xs uppercase tracking-wider mt-1.5 text-parchment/85">
              Local guides across the island's national parks
            </p>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <p className="text-clay font-bold tracking-[0.2em] uppercase text-xs mb-4">Who We Are</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-tight">
            Named for the tree that shades the elephant trails.
          </h2>
          <div className="mt-6 space-y-4 text-charcoal/80 leading-relaxed">
            <p>
              The kumbuk grows along the rivers of Minneriya, Wilpattu, and the Mahaweli —
              wide-canopied, deep-rooted, always near water. It's where mahouts once rested
              and where herds still gather at dusk. We took the name because it's how we
              plan: find the shade, follow the water, let the island set the pace.
            </p>
            <p>
              Kumbuk Trails is a small team based between Colombo and Kandy. No call
              centre, no subcontracted drivers you've never spoken to — every guide on
              our roster has worked their route for years, and every itinerary is built
              by hand for the traveller taking it.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <p className="font-display text-3xl font-semibold text-clay">9 yrs</p>
              <p className="text-sm text-charcoal/70 mt-1">Running private tours island-wide</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-clay">27</p>
              <p className="text-sm text-charcoal/70 mt-1">Countries our travellers have come from</p>
            </div>
          </div>
        </div>
      </div>
      <TrailDivider tone="clay" />
    </section>
  );
}
