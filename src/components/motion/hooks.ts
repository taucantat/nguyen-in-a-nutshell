import { useEffect, useRef, useState } from "react";

export type MotionState = "auto" | "playing" | "paused";

/** Công tắc cho các chuyển động lặp; tôn trọng cài đặt giảm chuyển động của máy. */
export function useMotionToggle() {
  const [motion, setMotion] = useState<MotionState>("auto");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotion(reduced ? "paused" : "playing");
  }, []);

  const toggle = () => setMotion((current) => (current === "paused" ? "playing" : "paused"));
  return { motion, toggle };
}

/** Thanh tiến độ cuộn: gắn ref vào phần tử cần co giãn theo chiều ngang. */
export function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${progress})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return ref;
}

/** Id của phần đang nằm giữa màn hình, để tô sáng mục trên thanh điều hướng. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
