/** Hình minh hoạ trừu tượng chuyển động cho từng dự án (không phải ảnh chụp thật). */
export function ProjectArt({ variant }: { variant: "script" | "poster" }) {
  return (
    <svg
      viewBox="0 0 400 260"
      aria-hidden="true"
      className="h-auto w-full bg-secondary transition-transform duration-700 ease-out group-hover:scale-105"
    >
      {variant === "script" ? (
        <g className="loop float">
          <rect x="70" y="44" width="260" height="172" rx="8" className="fill-card stroke-border" />
          <path d="M70 74h260" className="stroke-border" />
          {[88, 102, 116].map((x) => (
            <circle key={x} cx={x} cy="59" r="4" className="fill-primary" />
          ))}
          {[
            { y: 100, x: 96, width: 92 },
            { y: 124, x: 116, width: 150 },
            { y: 148, x: 116, width: 112 },
            { y: 172, x: 96, width: 56 },
          ].map((line, index) => (
            <path
              key={line.y}
              d={`M${line.x} ${line.y}h${line.width}`}
              pathLength="1"
              className="loop write stroke-foreground [stroke-width:5]"
              style={{ animationDelay: `${index * 0.5}s` }}
            />
          ))}
          <text x="308" y="200" textAnchor="end" className="fill-primary font-display text-[28px]">
            DSVN_
          </text>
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
