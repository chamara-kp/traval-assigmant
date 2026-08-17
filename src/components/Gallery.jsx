const PLACES = [
  {
    name: "Sigiriya",
    tag: "Cultural Triangle",
    desc: "Climb the lion's paws to a 5th-century palace floating above the jungle canopy.",
    bg: "#1F3B2C",
    image:
      "https://images.pexels.com/photos/34128249/pexels-photo-34128249.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Sigiriya rock fortress rising above the jungle, Sri Lanka",
    art: (
      <path
        d="M10 85 L45 20 L60 40 L75 15 L100 85 Z"
        fill="none"
        stroke="#E8B94C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    ),
  },
  {
    name: "Ella",
    tag: "Hill Country",
    desc: "Tea rows, mountain rail, and the Nine Arch Bridge waiting for the 9:05 to cross.",
    bg: "#8C3C22",
    image:
      "https://images.unsplash.com/photo-1566766189268-ecac9118f2b7?auto=format&fit=crop&w=800&q=75",
    alt: "Blue train crossing the Nine Arch Bridge in Ella, Sri Lanka",
    art: (
      <>
        <path
          d="M15 70 Q30 40 55 70 Q80 40 100 70"
          fill="none"
          stroke="#F6F1E4"
          strokeWidth="2"
        />
        <circle cx="55" cy="30" r="6" fill="#F6F1E4" />
      </>
    ),
  },
  {
    name: "Yala National Park",
    tag: "Wildlife Safari",
    desc: "The highest leopard density on earth, plus elephants, sloth bears, and crocodiles.",
    bg: "#B5502F",
    image:
      "https://images.pexels.com/photos/33130315/pexels-photo-33130315.jpeg?auto=compress&cs=tinysrgb&w=800", // <-- paste your Yala photo URL here, inside the quotes
    alt: "A leopard resting in the grasslands of Yala National Park, Sri Lanka",
    art: (
      <>
        <ellipse
          cx="55"
          cy="55"
          rx="26"
          ry="20"
          fill="none"
          stroke="#F6F1E4"
          strokeWidth="2"
        />
        <circle cx="42" cy="30" r="4" fill="#F6F1E4" />
        <circle cx="68" cy="30" r="4" fill="#F6F1E4" />
      </>
    ),
  },
  {
    name: "Mirissa",
    tag: "South Coast",
    desc: "Whale-watching before sunrise, palm-lined beach and fresh catch after.",
    bg: "#1F3B2C",
    image:
      "https://images.pexels.com/photos/5675024/pexels-photo-5675024.jpeg?auto=compress&cs=tinysrgb&w=800", // <-- paste your Mirissa photo URL here
    alt: "Palm-lined beach at Mirissa, south coast of Sri Lanka",
    art: (
      <path
        d="M10 60 Q30 45 50 60 T90 60 M10 75 Q30 60 50 75 T90 75"
        fill="none"
        stroke="#E8B94C"
        strokeWidth="2"
      />
    ),
  },
  {
    name: "Kandy",
    tag: "Cultural Capital",
    desc: "The Temple of the Tooth, a lakeside old town, and the last kingdom's hills.",
    bg: "#8C3C22",
    image:
      "https://images.pexels.com/photos/38253196/pexels-photo-38253196.jpeg?auto=compress&cs=tinysrgb&w=800", // <-- paste your Kandy photo URL here
    alt: "Temple of the Tooth beside Kandy Lake, Sri Lanka",
    art: (
      <path
        d="M25 80 L25 45 L55 20 L85 45 L85 80 Z M40 80 V60 H70 V80"
        fill="none"
        stroke="#F6F1E4"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    ),
  },
  {
    name: "Nuwara Eliya",
    tag: "Tea Country",
    desc: "Cool highland air, colonial bungalows, and the plantations that built Ceylon tea.",
    bg: "#B5502F",
    image:
      "https://images.pexels.com/photos/321570/pexels-photo-321570.jpeg?auto=compress&cs=tinysrgb&w=800", // <-- paste your Nuwara Eliya photo URL here
    alt: "Rolling tea plantations in Nuwara Eliya, Sri Lanka",
    art: (
      <>
        <path
          d="M15 75 h70 M15 65 h70 M15 55 h70"
          stroke="#F6F1E4"
          strokeWidth="2"
        />
        <path
          d="M15 55 L35 30 L55 55"
          fill="none"
          stroke="#F6F1E4"
          strokeWidth="2"
        />
      </>
    ),
  },
];

export default function Gallery() {
  return (
    <section id="destinations" className="bg-parchment">
      <div className="px-5 py-20 mx-auto max-w-7xl md:px-8 md:py-28">
        <div className="max-w-xl mb-14">
          <p className="text-clay font-bold tracking-[0.2em] uppercase text-xs mb-4">
            Where We Go
          </p>
          <h2 className="text-3xl font-semibold leading-tight font-display md:text-4xl text-ink">
            Six stops that show up on almost every route we plan.
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PLACES.map((p) => (
            <div key={p.name} className="overflow-hidden rounded-2xl group">
              <div
                className="relative flex items-center justify-center overflow-hidden h-44"
                style={{ backgroundColor: p.bg }}
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <svg
                    viewBox="0 0 110 100"
                    className="transition-transform duration-500 w-28 h-28 opacity-90 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    {p.art}
                  </svg>
                )}
              </div>
              <div className="p-6 border border-t-0 bg-white/60 border-ink/8 rounded-b-2xl">
                <p className="text-xs font-bold tracking-wider uppercase text-clay">
                  {p.tag}
                </p>
                <h3 className="font-display text-xl font-semibold text-ink mt-1.5">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
