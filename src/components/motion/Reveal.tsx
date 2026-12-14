"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useScrollMotion } from "@/lib/useScrollMotion";

type Props = { children: ReactNode; className?: string };

/** Raises its direct children into place, one after another, on first view. */
export function Reveal({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useScrollMotion(ref, (el) => {
    gsap.from(el.children, {
      y: 80,
      opacity: 0,
      duration: 1.4,
      ease: "power4.out",
      stagger: 0.1,
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: el, start: "top 82%", once: true },
    });
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
