import type { CSSProperties } from "react";

// Chân dung chấm pixel của Nguyên, vẽ lại từng chấm từ tranh Nguyên gửi.
// w: chấm sáng, r: chấm màu nhấn, dấu chấm: đèn tắt.
const rows = [
  ".......................................",
  ".......................................",
  ".......................................",
  "...........................r...........",
  "....................rrrrrrrr...........",
  "...................rrrrrrrrrr..........",
  "..................rrrrrrrrrrr..........",
  "................rrrrrrrrrrrrrrr........",
  "...............rrrrrrrrrrrrrrrrrrr.....",
  "..............rrrrrrrrrrrrrrrrrrrr.....",
  "............rrrrrrrrrrrrrrrrrrrrr......",
  "...........rrrrrrrrrrrrrrrrrrrrrr......",
  "..........rrrrrrrrrrrrrrrrrrrrrrrr.....",
  "..........rrrrrrrrrrrrrrrrrrrrrrrr.....",
  ".........rrrrrrrrrrrrrrrrrrrrrrrrrr....",
  "........rrrrrrrrrrrrrrrrrrrrrrrrrr.....",
  "........rrrrrrrwwrrwwwrrwwrrrrrrr......",
  "........rrrrrrwwwrwwwwrrwwrwrrrrr......",
  "........rrrrwwrrrrwwwwrrrrrwwrrrr......",
  "........rrrwwwwwwwwwwwwwwwwwwrrrr......",
  "........rrrwwwwrrwwwwwwwrrwwwrrr.......",
  ".........wwwwwwrrwwwwwwwrrwwwwww.......",
  "........wwwwwwwwwwwwwwwwwwwwwwww.......",
  "........wwwwwwwwwwwrwwwwwwwwwwww.......",
  "...........wwwwwwwwrwwwwwwwww..........",
  "...........wwwwwwwwrrwwwwwwww..........",
  "...........wwwwwwwwwwwwwwwwww..........",
  "............wwwwrwwwwwwrwwww...........",
  ".............wwwwrrrrrrwwww............",
  "..............wwwwwwwwwwww.............",
  "...............wwwwwwwwww..............",
  ".............rrrrwwwwwwrrrr............",
  ".........rrrrrrwrrrrrrrrwrrrrr.........",
  ".......rrrrrrrrrwrrrrrrwrrrrrrrr.......",
  ".....rrrrrrrrrrrrwrrrrwrrrrrrrrrrrr....",
  ".....rrrrrrrrrrrrrwrrwrrrrrrrrrrrrr....",
  "...rrrrrrrrrrrrrrrrwwrrrrrrrrrrrrrrr...",
  "...rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr...",
  "..rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr..",
  "..rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr..",
];

const tones = [
  { key: ".", className: "fill-border opacity-50" },
  { key: "r", className: "fill-primary" },
  { key: "w", className: "fill-foreground" },
] as const;

/** Một đường vẽ cho tất cả chấm cùng màu trên một hàng. */
const dots = (row: string, y: number, key: string) =>
  Array.from(row)
    .map((cell, x) => (cell === key ? `M${x + 0.09} ${y + 0.09}h.82v.82h-.82z` : ""))
    .join("");

export function PixelPortrait({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 39 40" role="img" aria-label={label} className="block h-auto w-full">
      {/* Sáng dần từng hàng, như bảng đèn LED đang quét. */}
      {rows.map((row, y) => (
        <g
          key={y}
          className="scan"
          style={{ animationDelay: `calc(var(--intro) + ${300 + y * 30}ms)` } as CSSProperties}
        >
          {tones.map((tone) => (
            <path key={tone.key} d={dots(row, y, tone.key)} className={tone.className} />
          ))}
        </g>
      ))}
      {/* Chớp mắt: che hàng trên của hai mắt trong tích tắc. */}
      <g className="loop eye-blink fill-foreground">
        <path d="M15.09 20.09h1.82v.82h-1.82zM24.09 20.09h1.82v.82h-1.82z" />
      </g>
    </svg>
  );
}
