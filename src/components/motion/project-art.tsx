/** Hình minh hoạ trừu tượng chuyển động cho từng dự án (không phải ảnh chụp thật). */
export function ProjectArt({ variant }: { variant: "notebook" | "poster" }) {
  return (
    <svg
      viewBox="0 0 400 260"
      aria-hidden="true"
      className="h-auto w-full bg-secondary transition-transform duration-700 ease-out group-hover:scale-105"
    >
      {variant === "notebook" ? (
        <g className="loop float">
          <rect x="88" y="44" width="224" height="172" rx="8" className="fill-card stroke-border" />
          <path d="M124 44v172" className="stroke-border" />
          {[76, 104, 132, 160].map((y, index) => (
            <g key={y}>
              <circle cx="146" cy={y} r="5" className="fill-none stroke-primary" />
              <path
                d={`M162 ${y}h${120 - index * 18}`}
                pathLength="1"
                className="loop write stroke-foreground [stroke-width:4]"
                style={{ animationDelay: `${index * 0.5}s` }}
              />
            </g>
          ))}
          <rect x="262" y="34" width="22" height="46" className="fill-primary" />
        </g>
      ) : (
        <>
          <g className="loop float">
            <rect x="70" y="48" width="128" height="170" className="fill-primary" />
            <circle cx="134" cy="112" r="38" className="fill-primary-foreground" />
            <path d="M90 178h88M90 194h56" className="stroke-primary-foreground [stroke-width:5]" />
          </g>
          <g className="loop float float-late">
            <rect x="208" y="36" width="128" height="170" className="fill-card stroke-border" />
            <g className="loop spin-shape">
              <rect x="244" y="70" width="56" height="56" className="fill-none stroke-primary [stroke-width:8]" />
            </g>
            <text x="224" y="182" className="fill-foreground font-display text-[42px]">
              CLB.
            </text>
          </g>
        </>
      )}
    </svg>
  );
}
