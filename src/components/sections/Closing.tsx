"use client";

import { useRef, useState } from "react";
import { closing, cta } from "@/content/site";
import { gsap } from "@/lib/gsap";
import { useScrollMotion } from "@/lib/useScrollMotion";

export function Closing() {
  const root = useRef<HTMLElement>(null);
  const [asked, setAsked] = useState(false);

  useScrollMotion(root, (el) => {
    gsap.from("[data-moon]", {
      scale: 0.8,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: 1 },
    });
  });

  return (
    <section id="open" ref={root} className="relative grid min-h-[44rem] place-items-center overflow-hidden sm:min-h-[56rem]">
      <div data-moon aria-hidden="true" className="absolute size-[40rem] overflow-hidden rounded-full bg-gold sm:size-[50rem]">
        <span className="absolute -right-[3%] -top-[3%] size-[94%] rounded-full bg-midnight" />
      </div>
      <div className="shell relative flex flex-col items-center text-center">
        <h2 className="heading max-w-xl">{closing.title}</h2>
        <p className="mt-5 text-lg text-mist">{closing.body}</p>
        <button
          type="button"
          onClick={() => setAsked(true)}
          className="mt-9 min-h-12 rounded-full bg-gold px-7 font-medium text-night transition-colors hover:bg-[#e6c67e]"
        >
          {cta.label}
        </button>
        <p role="status" className="mt-5 min-h-20 max-w-[38ch] leading-relaxed">
          {asked && closing.demoMessage}
        </p>
      </div>
    </section>
  );
}
