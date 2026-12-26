import { useEffect, useState } from "react";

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

/**
 * Theo dõi cuộn trang: đặt biến CSS --progress trên thẻ html, trả về phần trăm
 * đã cuộn và vị trí (0 đến 1) của từng phần trên thanh dọc.
 */
export function useScroll(ids: readonly string[]) {
  const [percent, setPercent] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [marks, setMarks] = useState<Record<string, number>>({});

  useEffect(() => {
    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
    const update = () => {
      const max = maxScroll();
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      document.documentElement.style.setProperty("--progress", progress.toFixed(4));
      setPercent(Math.round(progress * 100));
      setScrolled(window.scrollY > 24);
    };
    const measure = () => {
      const max = maxScroll();
      const next: Record<string, number> = {};
      for (const id of ids) {
        const node = document.getElementById(id);
        if (!node || max <= 0) continue;
        // Khớp với vạch giữa màn hình mà useActiveSection dùng.
        const top = node.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.45;
        next[id] = Math.min(Math.max(top / max, 0), 1);
      }
      setMarks(next);
      update();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, [ids]);

  return { percent, scrolled, marks };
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
