import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

type NavLink = { id: string; label: string };

const delayStyle = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties;
// Phần hiện cùng trang thì chờ màn chờ; menu mở bằng tay thì không.
const introStyle = (ms: number) =>
  ({ animationDelay: `calc(var(--intro) + ${ms}ms)` }) as CSSProperties;

/** Chữ cuộn lên khi rê chuột: bản thứ hai chỉ để trang trí. */
function RollText({ children }: { children: string }) {
  return (
    <span className="roll">
      <span className="roll-inner">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}

export function SiteNav({
  name,
  links,
  active,
  scrolled,
}: {
  name: string;
  links: readonly NavLink[];
  active: string;
  scrolled: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState("");
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });
  const items = useRef(new Map<string, HTMLLIElement>());
  const target = hovered || active;

  // Viên nền trượt tới mục đang rê chuột, hoặc mục đang xem. Đo thẻ li vì
  // animation trên li khiến offsetLeft của thẻ a bên trong luôn bằng 0.
  useEffect(() => {
    const measure = () => {
      const node = items.current.get(target);
      setPill((previous) =>
        node
          ? { left: node.offsetLeft, width: node.offsetWidth, visible: true }
          : { ...previous, visible: false },
      );
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [target]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="pointer-events-none sticky top-0 z-30 h-20 px-3">
      <div
        className={cn(
          "nav-shell pointer-events-auto relative mx-auto flex items-center justify-between gap-4 rounded-full border",
          scrolled || open
            ? "mt-3 h-14 max-w-3xl border-border bg-card/90 pl-6 pr-2 shadow-lg backdrop-blur-md"
            : "mt-2 h-16 max-w-5xl border-transparent bg-background/0 px-3 md:px-7",
        )}
      >
        <a
          data-magnetic
          href="#dau-trang"
          aria-label={name}
          className="wave rise whitespace-nowrap font-display text-2xl font-semibold"
        >
          {Array.from(name.normalize("NFC")).map((letter, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="wave-letter"
              style={{ transitionDelay: `${index * 35}ms` }}
            >
              {letter}
            </span>
          ))}
        </a>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-2 text-sm">
          <ul
            className="relative hidden items-center md:flex"
            onPointerLeave={() => setHovered("")}
          >
            <li
              aria-hidden="true"
              data-testid="nav-pill"
              className={cn(
                "nav-pill absolute inset-y-0 left-0 rounded-full bg-secondary",
                pill.visible ? "opacity-100" : "opacity-0",
              )}
              style={{ width: pill.width, transform: `translateX(${pill.left}px)` }}
            />
            {links.map((link, index) => (
              <li
                key={link.id}
                ref={(node) => {
                  if (node) items.current.set(link.id, node);
                  else items.current.delete(link.id);
                }}
                className="rise"
                style={introStyle(120 + index * 80)}
              >
                <a
                  data-magnetic
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "location" : undefined}
                  onPointerEnter={() => setHovered(link.id)}
                  onFocus={() => setHovered(link.id)}
                  onBlur={() => setHovered("")}
                  className={cn(
                    "roll-trigger relative block rounded-full px-4 py-1.5 text-muted-foreground transition-colors hover:text-foreground",
                    active === link.id && "text-foreground",
                  )}
                >
                  <RollText>{link.label}</RollText>
                </a>
              </li>
            ))}
          </ul>

          <a
            data-magnetic
            href="#lien-he"
            className="roll-trigger shine rise group flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground"
            style={introStyle(460)}
          >
            <RollText>Liên hệ</RollText>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:rotate-45"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Đóng menu" : "Mở menu"}
            className="burger relative size-10 rounded-full border md:hidden"
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </nav>

        {open ? (
          <ul className="menu-panel absolute inset-x-0 top-full mt-2 rounded-3xl border bg-card p-3 shadow-xl md:hidden">
            {links.map((link, index) => (
              <li key={link.id} className="rise" style={delayStyle(index * 70)}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 rounded-2xl px-4 py-3 hover:bg-secondary"
                >
                  <span aria-hidden="true" className="font-display italic text-primary">
                    0{index + 1}
                  </span>
                  <span className="font-display text-2xl">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </header>
  );
}
