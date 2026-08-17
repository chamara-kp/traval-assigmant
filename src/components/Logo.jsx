export default function Logo({ variant = "dark", className = "" }) {
  const textColor = variant === "light" ? "#F6F1E4" : "#1F3B2C";
  const subColor = variant === "light" ? "#E8B94C" : "#B5502F";
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="38" height="38" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="31" stroke={subColor} strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
        <path
          d="M32 14c9 6.5 14.5 15 14.5 23.5 0 3.2-1.2 5.3-3.3 5.3-2.2-4.6-5.7-7.8-11.2-9.8-5.5 2-9 5.2-11.2 9.8-2.1 0-3.3-2.1-3.3-5.3C17.5 29 23 20.5 32 14z"
          fill={subColor}
        />
        <rect x="29.6" y="38" width="4.8" height="15" rx="2" fill={textColor} />
      </svg>
      <span className="leading-tight">
        <span className="block font-display font-semibold tracking-tight text-[1.05rem]" style={{ color: textColor }}>
          Kumbuk Trails
        </span>
        <span className="block text-[0.6rem] font-semibold tracking-[0.22em] uppercase" style={{ color: subColor }}>
          Sri Lanka
        </span>
      </span>
    </div>
  );
}
