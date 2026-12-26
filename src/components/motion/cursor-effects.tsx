import { useEffect, useRef } from "react";

const TEXT_RADIUS = 110;
const MAGNET_RADIUS = 90;

/** Khoảng cách từ con trỏ tới mép hộp (0 nếu đang ở trong hộp). */
function distanceTo(box: DOMRect, x: number, y: number) {
  return Math.hypot(Math.max(box.left - x, 0, x - box.right), Math.max(box.top - y, 0, y - box.bottom));
}

/**
 * Vòng tròn đuổi theo con trỏ, nút bị "hút" về phía chuột và chữ nhấc lên khi
 * chuột tới gần. Chỉ chạy với chuột và khi chuyển động đang bật.
 */
export function CursorEffects({ enabled }: { enabled: boolean }) {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!enabled || !ring || !window.matchMedia("(pointer: fine)").matches) return;

    const pointer = { x: 0, y: 0 };
    const trail = { x: 0, y: 0 };
    let inside = false;
    let dirty = false;
    let frame = 0;

    const resetText = (group: Element) => {
      if (!group.hasAttribute("data-lit")) return;
      group.removeAttribute("data-lit");
      group.querySelectorAll<HTMLElement>("[data-near]").forEach((node) => {
        node.style.removeProperty("--near");
      });
    };

    const updateText = () => {
      document.querySelectorAll("[data-near-group]").forEach((group) => {
        const area = group.parentElement?.getBoundingClientRect();
        if (!inside || !area || distanceTo(area, pointer.x, pointer.y) > TEXT_RADIUS) {
          resetText(group);
          return;
        }
        group.setAttribute("data-lit", "");
        group.querySelectorAll<HTMLElement>("[data-near]").forEach((node) => {
          const box = node.getBoundingClientRect();
          const near = Math.max(0, 1 - distanceTo(box, pointer.x, pointer.y) / TEXT_RADIUS);
          node.style.setProperty("--near", (near * near).toFixed(3));
        });
      });
    };

    const updateMagnets = () => {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((node) => {
        const box = node.getBoundingClientRect();
        // Trừ độ lệch hiện tại để lực hút tính theo vị trí gốc của nút.
        const [shiftX = 0, shiftY = 0] = node.style.translate.split(" ").map((v) => parseFloat(v) || 0);
        const dx = pointer.x - (box.left + box.width / 2 - shiftX);
        const dy = pointer.y - (box.top + box.height / 2 - shiftY);
        const near = inside && distanceTo(box, pointer.x, pointer.y) < MAGNET_RADIUS;
        if (near) {
          const limit = (value: number) => Math.max(-12, Math.min(12, value * 0.25));
          node.style.translate = `${limit(dx).toFixed(1)}px ${limit(dy).toFixed(1)}px`;
        } else if (node.style.translate) {
          node.style.translate = "";
        }
      });
    };

    const tick = () => {
      trail.x += (pointer.x - trail.x) * 0.18;
      trail.y += (pointer.y - trail.y) * 0.18;
      ring.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`;
      if (dirty) {
        dirty = false;
        updateText();
        updateMagnets();
      }
      const settled = Math.abs(pointer.x - trail.x) < 0.3 && Math.abs(pointer.y - trail.y) < 0.3;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const schedule = () => {
      dirty = true;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!inside) {
        trail.x = event.clientX;
        trail.y = event.clientY;
      }
      inside = true;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      ring.dataset["visible"] = "true";
      const target = event.target instanceof Element ? event.target : null;
      ring.dataset["hover"] = String(Boolean(target?.closest("a, button")));
      schedule();
    };
    const leave = () => {
      inside = false;
      ring.dataset["visible"] = "false";
      schedule();
    };
    const press = () => (ring.dataset["down"] = "true");
    const release = () => (ring.dataset["down"] = "false");

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("pointerdown", press);
    document.addEventListener("pointerup", release);
    window.addEventListener("scroll", schedule, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("pointerup", release);
      window.removeEventListener("scroll", schedule);
      inside = false;
      ring.dataset["visible"] = "false";
      updateText();
      updateMagnets();
    };
  }, [enabled]);

  return (
    <div ref={ringRef} aria-hidden="true" data-testid="cursor-ring" className="cursor-ring">
      <span />
    </div>
  );
}
