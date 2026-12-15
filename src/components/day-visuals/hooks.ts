import { useEffect, useState } from "react";

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Reveals `text` character by character. Shows everything at once under reduced motion. */
export function useTypewriter(text: string, active: boolean, speed = 28, startDelay = 250) {
  const [count, setCount] = useState(() => (prefersReducedMotion() || !active ? text.length : 0));

  useEffect(() => {
    if (prefersReducedMotion() || !active) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let id = 0;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            window.clearInterval(id);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, startDelay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [text, active, speed, startDelay]);

  return { text: text.slice(0, count), done: count >= text.length };
}

/** Animates a number from `from` to `to` (ease-out). Jumps straight to `to` under reduced motion. */
export function useCountUp(from: number, to: number, active: boolean, duration = 1100, delay = 350) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? to : from));

  useEffect(() => {
    if (prefersReducedMotion() || !active) {
      setValue(to);
      return;
    }
    setValue(from);
    let raf = 0;
    const timer = window.setTimeout(() => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        setValue(from + (to - from) * (1 - Math.pow(1 - t, 3)));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [from, to, active, duration, delay]);

  return value;
}
