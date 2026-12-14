import type { RefObject } from "react";
import { gsap, MOTION_OK, useGSAP } from "./gsap";

/**
 * Runs a GSAP setup the first time its section comes near the viewport.
 * Measuring every section during load would block the main thread on phones.
 */
export function useScrollMotion(ref: RefObject<HTMLElement | null>, setup: (el: HTMLElement) => void) {
  useGSAP((_, contextSafe) => {
    const el = ref.current;
    if (!el || !contextSafe) return;
    const start = contextSafe(() => {
      gsap.matchMedia().add(MOTION_OK, () => setup(el));
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        start();
      },
      { rootMargin: "0px 0px 50% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, { scope: ref });
}
