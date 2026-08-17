export default function TrailDivider({ flip = false, tone = "ink" }) {
  const color = tone === "sand" ? "#E8B94C" : tone === "clay" ? "#B5502F" : "#1F3B2C";
  return (
    <div className={`w-full overflow-hidden ${flip ? "rotate-180" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-8 md:h-10">
        <path
          d="M0 20 C 150 5, 300 35, 450 20 S 750 5, 900 20 S 1100 35, 1200 20"
          fill="none"
          stroke={color}
          strokeWidth="2"
          className="trail-line"
          opacity="0.55"
        />
        <circle cx="60" cy="18" r="3" fill={color} opacity="0.7" />
        <circle cx="600" cy="21" r="3" fill={color} opacity="0.7" />
        <circle cx="1140" cy="19" r="3" fill={color} opacity="0.7" />
      </svg>
    </div>
  );
}
