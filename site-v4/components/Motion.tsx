"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Lightweight motion controller (no dependencies).
 * - [data-r]           → reveal when it enters the viewport (class "in")
 * - [data-r="stagger"] → children reveal one after another
 * - [data-parallax]    → gentle scroll-driven vertical drift of the inner image
 * Only active when <html> has the "motion" class, which the inline head script
 * adds unless the visitor prefers reduced motion. Content is never blocked:
 * without JS or with reduced motion everything is simply visible.
 */
export function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("motion")) return;

    let pending = Array.from(document.querySelectorAll<HTMLElement>("[data-r]:not(.in)"));
    pending.forEach((el) => {
      if (el.dataset.r === "stagger") {
        Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--d", String(i)));
      }
    });
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));

    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < vh * 0.9) {
          el.classList.add("in");
          return false;
        }
        return true;
      });
      for (const el of parallax) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const progress = (r.top + r.height / 2 - vh / 2) / vh; // -1 … 1
        const amount = Number(el.dataset.parallax || 40);
        el.style.setProperty("--py", `${(-progress * amount).toFixed(1)}px`);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    // Safety net when animation frames are throttled (background tabs etc.)
    const timer = window.setInterval(update, 300);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearInterval(timer);
    };
  }, [pathname]);

  return null;
}

