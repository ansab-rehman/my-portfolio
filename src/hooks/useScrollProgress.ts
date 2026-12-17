import { useEffect, useRef, useState } from "react";

/**
 * Tracks which beat is active, the 0-1 scroll progress through a section, and
 * the fractional beat position at the viewport centre (`beatPos`).
 * Beats are children matched by `[data-beat]` inside the ref'd element.
 */
export function useScrollProgress<T extends HTMLElement>(count: number) {
  const ref = useRef<T | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  // Fractional beat index under the viewport centre (0 = first beat centred).
  const [beatPos, setBeatPos] = useState(0);
  // True while the section is within ~one viewport of the screen.
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const beats = Array.from(el.querySelectorAll<HTMLElement>("[data-beat]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = beats.indexOf(e.target as HTMLElement);
            if (i >= 0) setActiveIndex(i);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    beats.forEach((b) => observer.observe(b));

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.5;
      const p = total > 0 ? (window.innerHeight * 0.5 - r.top) / total : 0;
      setProgress(Math.min(1, Math.max(0, p)));

      const mid = window.innerHeight * 0.5;
      const centres = beats.map((b) => {
        const br = b.getBoundingClientRect();
        return br.top + br.height / 2;
      });
      let pos = 0;
      if (centres.length > 1) {
        if (mid >= centres[centres.length - 1]) pos = centres.length - 1;
        else if (mid > centres[0]) {
          for (let i = 0; i < centres.length - 1; i += 1) {
            if (mid <= centres[i + 1]) {
              pos = i + (mid - centres[i]) / (centres[i + 1] - centres[i]);
              break;
            }
          }
        }
      }
      setBeatPos(pos);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    let listening = false;
    const attach = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    };
    const detach = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    let nearObserver: IntersectionObserver | null = null;
    if (!reduce) {
      update();
      nearObserver = new IntersectionObserver(
        (entries) => {
          const last = entries[entries.length - 1];
          if (!last) return;
          setNear(last.isIntersecting);
          if (last.isIntersecting) {
            attach();
            if (!raf) raf = requestAnimationFrame(update);
          } else {
            detach();
            if (raf) {
              cancelAnimationFrame(raf);
              raf = 0;
            }
            update();
          }
        },
        { rootMargin: "100% 0px 100% 0px", threshold: 0 }
      );
      nearObserver.observe(el);
    }
    return () => {
      observer.disconnect();
      nearObserver?.disconnect();
      detach();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [count]);

  return { ref, activeIndex, progress, beatPos, near };
}
