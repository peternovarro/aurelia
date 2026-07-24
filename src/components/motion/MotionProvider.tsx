"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type MotionState = {
  /** true when JS is running and the user allows motion */
  motionOk: boolean;
};

const MotionContext = createContext<MotionState>({ motionOk: false });
export const useMotion = () => useContext(MotionContext);

/**
 * Single animation architecture for the whole site:
 * Lenis drives scrolling through GSAP's ticker; ScrollTrigger listens to
 * Lenis. Everything respects prefers-reduced-motion, in which case native
 * scrolling is kept and all reveal states stay visible.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [motionOk, setMotionOk] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    document.documentElement.classList.add("motion-ok");
    const enable = requestAnimationFrame(() => setMotionOk(true));

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      cancelAnimationFrame(enable);
      gsap.ticker.remove(raf);
      lenis.destroy();
      document.documentElement.classList.remove("motion-ok");
    };
  }, []);

  // Reveal choreography, re-run per route.
  useEffect(() => {
    if (!motionOk) return;

    const ctx = gsap.context(() => {
      // Block reveals: fade-and-rise, staggered when grouped.
      document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal]");
        if (!items.length) return;
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: group, start: "top 82%" },
        });
      });
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.closest("[data-reveal-group]")) return;
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
      // Masked line reveals for display headings.
      document.querySelectorAll<HTMLElement>("[data-reveal-line]").forEach((line, i) => {
        const inner = line.querySelector<HTMLElement>(".line-inner");
        if (!inner) return;
        gsap.to(inner, {
          y: 0,
          duration: 1.1,
          ease: "power4.out",
          delay: (i % 3) * 0.08,
          scrollTrigger: { trigger: line, start: "top 88%" },
        });
      });
    });

    // New content mounts at old scroll position; recalc after paint.
    const t = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [motionOk, pathname]);

  // Reset scroll to top on navigation (Lenis keeps its own position).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return <MotionContext.Provider value={{ motionOk }}>{children}</MotionContext.Provider>;
}
