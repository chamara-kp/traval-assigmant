import TrailDivider from "./TrailDivider";

const REVIEWS = [
  {
    name: "Freya Holm",
    origin: "Copenhagen, Denmark",
    initials: "FH",
    quote:
      "Our driver rerouted around a landslide closure without us even noticing a delay. Every stay, transfer, and safari was exactly as planned — better, twice.",
    rating: 5,
  },
  {
    name: "Marcus Villeneuve",
    origin: "Toronto, Canada",
    initials: "MV",
    quote:
      "Told them we wanted fewer temples and more hiking. They rebuilt our whole route around Knuckles and Ella within a day, no extra fee.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    origin: "Bengaluru, India",
    initials: "PN",
    quote:
      "The Yala tracker got us within thirty metres of a leopard on our second drive. Our coordinator answered a 6am WhatsApp about a flight change in minutes.",
    rating: 5,
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill={i < count ? "#E8B94C" : "none"} stroke="#E8B94C" strokeWidth="1.5">
          <path d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.3l7.1-.7z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-inkdeep">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-xl mb-14">
          <p className="text-sand font-bold tracking-[0.2em] uppercase text-xs mb-4">From The Road</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-parchment leading-tight">
            What travellers tell us after, not just during.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="bg-parchment/[0.05] border border-parchment/12 rounded-2xl p-7 flex flex-col">
              <Stars count={r.rating} />
              <blockquote className="text-parchment/85 text-[0.95rem] leading-relaxed mt-4 flex-1">
                "{r.quote}"
              </blockquote>
              <figcaption className="flex items-center gap-3 mt-6 pt-6 border-t border-parchment/10">
                <span className="w-10 h-10 rounded-full bg-sand text-charcoal font-display font-semibold flex items-center justify-center text-sm shrink-0">
                  {r.initials}
                </span>
                <span>
                  <span className="block text-parchment font-semibold text-sm">{r.name}</span>
                  <span className="block text-parchment/55 text-xs">{r.origin}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <TrailDivider tone="sand" flip />
    </section>
  );
}
