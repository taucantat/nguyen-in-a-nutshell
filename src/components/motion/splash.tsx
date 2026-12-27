/**
 * Màn chờ khi mở trang. Chạy hoàn toàn bằng CSS nên hiện ngay từ khung hình đầu
 * và tự biến mất kể cả khi JavaScript chưa tải xong. Thời điểm vén màn khớp với
 * biến --intro trong styles.css.
 */
export function Splash({ name, lines }: { name: string; lines: string[] }) {
  const letters = Array.from(name.normalize("NFC"));

  return (
    <div aria-hidden="true" data-testid="splash" className="splash">
      <div className="splash-curtain splash-curtain-back bg-primary" />
      <div className="splash-curtain splash-curtain-front bg-background">
        <div className="relative flex size-64 items-center justify-center">
          <svg viewBox="0 0 200 200" className="absolute inset-0 size-full fill-none">
            <circle cx="100" cy="100" r="92" pathLength="1" className="splash-ring stroke-primary" />
            <g className="loop splash-orbit">
              <circle cx="100" cy="100" r="80" className="stroke-border [stroke-dasharray:1_6]" />
              <text x="100" y="25" textAnchor="middle" className="fill-primary text-sm">
                ✦
              </text>
            </g>
          </svg>
          <p className="font-display text-6xl font-medium leading-none">
            {letters.map((letter, index) => (
              <span key={index} className="splash-letter" style={{ animationDelay: `${index * 80}ms` }}>
                {letter}
              </span>
            ))}
            <span className="splash-letter text-primary" style={{ animationDelay: "440ms" }}>
              .
            </span>
          </p>
        </div>
        <p className="splash-fade mt-8 px-6 text-center text-sm font-medium tracking-[0.2em] text-muted-foreground">
          {lines.map((line) => (
            <span key={line} className="block leading-relaxed">
              {line}
            </span>
          ))}
        </p>
        <div className="mt-6 h-px w-40 bg-border">
          <div className="splash-bar h-full bg-primary" />
        </div>
        <p className="splash-count mt-3 font-display text-lg italic text-primary" />
      </div>
    </div>
  );
}
