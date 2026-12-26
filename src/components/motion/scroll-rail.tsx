import { ArrowUp } from "lucide-react";

import { cn } from "@/lib/utils";

type Stop = { id: string; label: string };

/**
 * Trang trí và điều hướng theo vị trí cuộn. Các phần co giãn đọc biến CSS
 * --progress (0 đến 1) do useScroll đặt trên thẻ html.
 */
export function ScrollRail({
  stops,
  marks,
  active,
  percent,
}: {
  stops: readonly Stop[];
  marks: Record<string, number>;
  active: string;
  percent: number;
}) {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px]">
        <div className="top-progress h-full" />
      </div>

      <nav
        aria-label="Vị trí trên trang"
        className="fixed right-2 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex lg:right-6"
      >
        <div className="relative h-56 w-6">
          <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border" />
          <span aria-hidden="true" className="rail-fill absolute inset-y-0 left-[11px] w-0.5 bg-primary" />
          {stops.map((stop) => {
            const mark = marks[stop.id];
            if (mark === undefined) return null;
            return (
              <a
                key={stop.id}
                href={`#${stop.id}`}
                aria-label={stop.label}
                aria-current={active === stop.id ? "location" : undefined}
                className="group absolute left-0 flex size-6 -translate-y-1/2 items-center justify-center"
                style={{ top: `${mark * 100}%` }}
              >
                <span
                  className={cn(
                    "size-2 rounded-full border border-primary transition-all duration-300 group-hover:scale-150",
                    percent >= Math.floor(mark * 100) ? "bg-primary" : "bg-background",
                    active === stop.id && "scale-150 ring-4 ring-primary/20",
                  )}
                />
                <span className="pointer-events-none absolute right-full mr-2 translate-x-2 whitespace-nowrap rounded-full bg-foreground px-3 py-1 text-xs text-background opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                  {stop.label}
                </span>
              </a>
            );
          })}
          <span aria-hidden="true" className="rail-marker pointer-events-none absolute left-0 flex size-6 items-center justify-center">
            <span className="loop spin-shape-fast block text-lg leading-none text-primary">✦</span>
          </span>
        </div>
        <span aria-hidden="true" className="font-display text-xs italic tabular-nums text-muted-foreground">
          {percent}%
        </span>
      </nav>

      <a
        href="#dau-trang"
        aria-label="Cuộn lên đầu trang"
        className={cn(
          "to-top group fixed bottom-16 right-3 z-30 flex size-11 items-center justify-center rounded-full bg-card shadow-md",
          percent > 6 ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0",
        )}
      >
        <svg aria-hidden="true" viewBox="0 0 44 44" className="absolute inset-0 -rotate-90 fill-none">
          <circle cx="22" cy="22" r="20" className="stroke-border" strokeWidth="2" />
          <circle cx="22" cy="22" r="20" pathLength="1" className="ring-fill stroke-primary" strokeWidth="2.5" />
        </svg>
        <ArrowUp aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-1" />
      </a>
    </>
  );
}
