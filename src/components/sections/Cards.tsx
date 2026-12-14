"use client";

import { useRef } from "react";
import { BankCard } from "@/components/brand/BankCard";
import { Reveal } from "@/components/motion/Reveal";
import { PointList } from "@/components/ui/PointList";
import { cards } from "@/content/site";
import { gsap } from "@/lib/gsap";
import { useScrollMotion } from "@/lib/useScrollMotion";

export function Cards() {
  const stage = useRef<HTMLDivElement>(null);

  // The pair starts stacked and fans out as the section scrolls by.
  useScrollMotion(stage, (el) => {
    const scrollTrigger = { trigger: el, start: "top 75%", end: "center 45%", scrub: 2 };
    gsap.from("[data-card=gold]", { xPercent: -40, rotation: 0, ease: "power1.out", scrollTrigger });
    gsap.from("[data-card=midnight]", { xPercent: 40, rotation: 0, ease: "power1.out", scrollTrigger });
  });

  return (
    <section id="cards" className="overflow-hidden">
      <div className="shell grid items-center gap-16 pb-28 lg:grid-cols-2 lg:gap-20 lg:pb-36">
        <div ref={stage} className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <div data-card="gold" className="absolute right-[6%] top-[14%] w-[44%] [transform:rotate(12deg)]">
            <BankCard variant="gold" />
          </div>
          <div data-card="midnight" className="absolute left-[6%] top-[12%] w-[44%] [transform:rotate(-12deg)]">
            <BankCard variant="midnight" />
          </div>
        </div>
        <Reveal>
          <h2 className="heading">{cards.title}</h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-mist">{cards.body}</p>
          <PointList items={cards.perks} tone="dark" className="mt-10 space-y-7" />
        </Reveal>
      </div>
    </section>
  );
}
