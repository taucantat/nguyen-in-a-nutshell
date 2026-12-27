import type { CSSProperties } from "react";

// Chân dung chấm pixel của Nguyên, lấy đúng từng chấm từ ảnh Nguyên gửi.
// w: da và chuỗi hạt, h: tóc và nét mặt, s: áo, dấu chấm: đèn tắt.
const rows = [
  "........................................",
  "........................................",
  "..................h.........h...........",
  ".................hhhhhhhhhhhh...........",
  "...............hhhhhhhhhhhhhhh..........",
  ".........hhhhhhhhhhhhhhhhhhhhh..........",
  "..........hhhhhhhhhhhhhhhhhhhhhh........",
  "..........hhhhhhhhhhhhhhhhhhhhhhhhh.....",
  ".........hhhhhhhhhhhhhhhhhhhhhhhhhh.....",
  ".........hhhhhhhhhhhhhhhhhhhhhhhhh......",
  "........hhhhhhhhhhhhhhhhhhhhhhhhhh......",
  "........hhhhhhhhhhhhhhhhhhhhhhhhhhh.....",
  ".......hhhhhhhhhhhhhhhhhhhhhhhhhhhh.....",
  ".......hhhhhhhhhhhhhhhhhhhhhhhhhhhhh....",
  "........hhhhhhhhhhhhhhhhhhhhhhhhhhh.....",
  "........hhhhhwhhwwhhwwwhhwwhhhhhhhh.....",
  "........hhhhhwhwwwhwwwwhhwwhwhhhhh......",
  "........hhhhhwwhhhhwwwwhhhhhwwhhhh......",
  ".........hhhwwwwwwwwwwwwwwwwwwhhh.......",
  ".........hhhwwwwhhwwwwwwwhhwwwhhh.......",
  ".........wwwwwwwhhwwwwwwwhhwwwwww.......",
  ".........wwwwwwwwwwwwwwwwwwwwwwww.......",
  ".........wwwwwwwwwwwswwwwwwwwwwww.......",
  "............wwwwwwwwswwwwwwwww..........",
  "............wwwwwwwwsswwwwwwww..........",
  "............wwwwwwwwwwwwwwwwww..........",
  ".............wwwwhwwwwwwhwwww...........",
  "..............wwwwhhhhhhwwww............",
  "...............wwwwwwwwwwww.............",
  "................wwwwwwwwww..............",
  "..............sssswwwwwwssss............",
  "...........ssssswsssssssswsssss.........",
  ".........sssssssswsssssswssssssss.......",
  "......sssssssssssswsssswssssssssssss....",
  "......ssssssssssssswsswsssssssssssss....",
  ".....ssssssssssssssswwsssssssssssssss...",
  ".....ssssssssssssssssssssssssssssssss...",
  "....ssssssssssssssssssssssssssssssssss..",
  "....ssssssssssssssssssssssssssssssssss..",
  "...ssssssssssssssssssssssssssssssssssss.",
];

const tones = [
  { key: ".", className: "dot-off" },
  { key: "h", className: "dot-hair" },
  { key: "s", className: "dot-shirt" },
  { key: "w", className: "dot-skin" },
] as const;

/** Một đường vẽ cho tất cả chấm cùng màu trên một hàng. */
const dots = (row: string, y: number, key: string) =>
  Array.from(row)
    .map((cell, x) => (cell === key ? `M${x + 0.09} ${y + 0.09}h.82v.82h-.82z` : ""))
    .join("");

export function PixelPortrait({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 40 40" role="img" aria-label={label} className="block h-auto w-full">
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
      <g className="loop eye-blink dot-skin">
        <path d="M15.09 19.09h1.82v.82h-1.82zM24.09 19.09h1.82v.82h-1.82z" />
      </g>
    </svg>
  );
}
