import type { PointerEvent } from "react";

const ringText = "HỌC TẬP ✦ DESIGNER ✦ VIBECODING ✦ ".repeat(2);

/** Hình động trang trí: quỹ đạo, đường cong bút vẽ (thiết kế) và thẻ mã (vibecoding). */
export function HeroArt({ interactive }: { interactive: boolean }) {
  // Các lớp dịch nhẹ theo con trỏ chuột để tạo chiều sâu.
  function move(event: PointerEvent<HTMLDivElement>) {
    if (!interactive || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--px", x.toFixed(3));
    event.currentTarget.style.setProperty("--py", y.toFixed(3));
  }

  function reset(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--px", "0");
    event.currentTarget.style.setProperty("--py", "0");
  }

  return (
    <div aria-hidden="true" onPointerMove={move} onPointerLeave={reset} className="art-in">
      <svg viewBox="0 0 420 420" className="h-auto w-full overflow-visible">
        <defs>
          <path id="ring-path" d="M210 24a186 186 0 1 1 0 372a186 186 0 1 1 0-372" />
        </defs>

        <g className="layer-far">
          <g className="loop spin-slow">
            <text className="fill-muted-foreground text-[11px] font-medium tracking-[0.2em]">
              <textPath href="#ring-path" textLength="1160">
                {ringText}
              </textPath>
            </text>
          </g>
          <circle cx="210" cy="210" r="160" pathLength="1" className="draw fill-none stroke-border" />
          <circle cx="210" cy="210" r="112" className="fill-none stroke-border [stroke-dasharray:2_7]" />
        </g>

        <g className="layer-mid">
          <g className="loop breathe">
            <circle cx="210" cy="210" r="76" className="fill-primary" />
          </g>
          <g className="loop spin">
            <circle cx="210" cy="210" r="160" className="fill-none" />
            <circle cx="370" cy="210" r="7" className="fill-primary" />
            <circle cx="50" cy="210" r="3.5" className="fill-foreground" />
          </g>
          <g className="loop spin-reverse">
            <circle cx="210" cy="210" r="112" className="fill-none" />
            <circle cx="210" cy="98" r="5" className="fill-foreground" />
          </g>
        </g>

        <g className="layer-near">
          <path
            d="M72 292C130 150 208 344 256 214S322 112 356 128"
            pathLength="1"
            className="draw draw-late fill-none stroke-foreground [stroke-width:1.5]"
          />
          <g className="pop-in">
            <path d="M72 292 130 150M356 128 322 112" className="stroke-muted-foreground" />
            <circle cx="130" cy="150" r="4" className="fill-background stroke-foreground" />
            <circle cx="322" cy="112" r="4" className="fill-background stroke-foreground" />
            <rect x="67" y="287" width="10" height="10" className="fill-background stroke-foreground" />
            <rect x="351" y="123" width="10" height="10" className="fill-background stroke-foreground" />
          </g>

          <g className="loop float">
            <rect x="224" y="260" width="112" height="66" rx="8" className="fill-card stroke-border" />
            <circle cx="238" cy="274" r="3" className="fill-primary" />
            <circle cx="249" cy="274" r="3" className="fill-border" />
            <path d="M238 292h52" className="stroke-foreground [stroke-width:3]" />
            <path d="M238 306h80" className="stroke-border [stroke-width:3]" />
            <rect x="298" y="286" width="2.5" height="12" className="loop blink fill-primary" />
          </g>

          <g className="loop float float-late">
            <circle cx="98" cy="106" r="30" className="fill-card stroke-border" />
            <text x="98" y="115" textAnchor="middle" className="fill-foreground font-display text-[26px]">
              Aa
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
