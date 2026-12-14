"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { BankCard } from "@/components/brand/BankCard";
import { Moon } from "@/components/brand/Logo";
import { HomeScreen, Phone } from "@/components/brand/Phone";
import { ButtonLink } from "@/components/ui/Button";
import { cta, manifesto } from "@/content/site";
import { gsap } from "@/lib/gsap";
import { useScrollMotion } from "@/lib/useScrollMotion";

// Scroll distance in screens. Lower these to make the scene shorter.
const INTRO = 3;
const MAIN = 4;

/**
 * Pinned scene: lines of copy build up in front of one night window, then the
 * view pulls back to nine of them. The next section slides over it on the way
 * out, so whatever follows must be positioned and opaque.
 */
export function TypographicManifesto() {
  const root = useRef<HTMLElement>(null);

  useScrollMotion(root, (el) => {
    const find = gsap.utils.selector(el);
    const words = find("[data-fade]");
    const step = (MAIN * 0.5) / words.length;

    const scene = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
    });
    find("[data-caption]").forEach((caption, i) => {
      scene.fromTo(caption, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: INTRO * 0.14 }, INTRO * (0.04 + i * 0.22));
    });
    scene
      .to(find("[data-captions]"), { autoAlpha: 0, y: -16, duration: INTRO * 0.18 }, INTRO * 0.82)
      .fromTo(find("[data-gallery]"), { scale: 1 }, { scale: 0.5, duration: MAIN * 0.75 }, INTRO)
      .fromTo(find("[data-media]"), { scale: 1.25 }, { scale: 1, duration: MAIN * 0.75 }, INTRO)
      .fromTo(find("[data-header]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, INTRO)
      .fromTo(words, { opacity: 0 }, { opacity: 1, duration: step * 3, stagger: step }, INTRO + MAIN * 0.1)
      .set({}, {}, INTRO + MAIN);

    // Last screen: the scene drifts up and darkens under the next section.
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "bottom 200%", end: "bottom bottom", scrub: true },
      })
      .fromTo(find("[data-inner]"), { yPercent: 0 }, { yPercent: -25 }, 0)
      .fromTo(find("[data-shade]"), { opacity: 0 }, { opacity: 1 }, 0);
  });

  return (
    <section
      id="manifesto"
      ref={root}
      aria-labelledby="manifesto-title"
      style={{ "--screens": INTRO + MAIN + 1 } as CSSProperties}
      className="relative pinned:-mb-[100svh] pinned:h-[calc(var(--screens)*100svh)]"
    >
      <div className="relative overflow-hidden bg-night pinned:sticky pinned:top-0 pinned:h-svh">
        <div
          data-inner
          className="relative flex min-h-svh flex-col items-center justify-center gap-16 px-6 py-32 text-center pinned:h-full pinned:py-0"
        >
          <div
            data-gallery
            aria-hidden="true"
            className="absolute -left-[calc(100%+1rem)] -top-[calc(100%+1rem)] grid h-[calc(300%+2rem)] w-[calc(300%+2rem)] scale-50 grid-cols-3 grid-rows-3 gap-4 text-left pinned:scale-100"
          >
            <Windows />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgb(7_11_22/0.85),rgb(7_11_22/0.7)_42%,rgb(7_11_22/0.1)_85%)]" />

          <div data-captions className="relative space-y-[0.45em] font-display text-[clamp(1.875rem,4.6vw,4.25rem)] font-light leading-tight tracking-tight pinned:absolute pinned:inset-x-6 pinned:inset-y-0 pinned:grid pinned:content-center">
            {manifesto.captions.map((caption) => (
              <p key={caption} data-caption>{caption}</p>
            ))}
          </div>

          <div data-header className="relative flex flex-col items-center">
            <h2 id="manifesto-title" className="max-w-[14ch] text-[clamp(2.5rem,5.4vw,5rem)] font-light leading-[1.05] tracking-tight">
              {manifesto.title.split(" ").map((word, i) => (
                <span key={i}>
                  <span data-fade>{word}</span>{" "}
                </span>
              ))}
            </h2>
            <p data-fade className="mt-6 max-w-[20ch] text-lg sm:max-w-[38ch] leading-relaxed">{manifesto.body}</p>
            <div data-fade className="mt-9">
              <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
            </div>
          </div>
        </div>
        <div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-night opacity-0" />
      </div>
    </section>
  );
}

const stars = Array.from({ length: 42 }, (_, i) => ({
  left: `${((i * 61.803 + 7) % 100).toFixed(2)}%`,
  top: `${((i * 37.709 + (i % 5) * 4.3) % 100).toFixed(2)}%`,
  size: i % 7 === 0 ? 4 : 2,
  animationDelay: `-${(i % 8) * 0.6}s`,
}));

function Stars() {
  return stars.map(({ size, ...style }, i) => (
    <span
      key={i}
      className={`absolute rounded-full bg-day ${size > 2 ? "animate-twinkle" : "opacity-60"}`}
      style={{ ...style, width: size, height: size }}
    />
  ));
}

function Window({ children, className }: { children: ReactNode; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[2.5rem] ring-2 ring-inset ring-white/15 ${className}`}>
      <div data-media className="absolute inset-0">{children}</div>
    </div>
  );
}

// Only the inner half of each outer window is on screen once the view has
// pulled back, so everything leans toward the centre of the mosaic.
function Windows() {
  // Hidden in the static fallback, where copy covers the whole section.
  const figure = "absolute hidden pinned:block whitespace-nowrap font-display font-light leading-none tabular-nums";
  return (
    <>
      <Window className="bg-[linear-gradient(#070b16,#16264d)]">
        <Stars />
        <Moon className="absolute bottom-[14%] right-[12%] size-[34vmin]" />
      </Window>
      <Window className="bg-midnight">
        <span className={`${figure} bottom-[16%] left-1/2 -translate-x-1/2 text-[17vmin] text-gold`}>3:00 AM</span>
      </Window>
      <Window className="bg-gold">
        <div className="absolute bottom-[8%] left-[9%] w-[38vmin] rotate-[14deg]">
          <BankCard variant="midnight" />
        </div>
      </Window>

      <Window className="bg-dusk">
        <div className="absolute right-[7%] top-1/2 -translate-y-1/2">
          <Phone time="3:00" className="origin-right sm:scale-125">
            <HomeScreen />
          </Phone>
        </div>
      </Window>
      <Window className="bg-[linear-gradient(#070b16,#16264d)]">
        <Stars />
        <span className="absolute left-1/2 top-1/2 size-[88vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-dusk" />
      </Window>
      <Window className="bg-[linear-gradient(#24386b,#8fa0c9_55%,#eac98a)]">
        <span className="absolute -bottom-[18vmin] left-[8%] size-[64vmin] rounded-full bg-gold" />
      </Window>

      <Window className="bg-midnight">
        <div className="absolute right-[9%] top-[9%] w-[38vmin] -rotate-[14deg]">
          <BankCard variant="gold" />
        </div>
      </Window>
      <Window className="bg-midnight pinned:bg-day">
        <span className={`${figure} left-1/2 top-[18%] -translate-x-1/2 text-[17vmin] text-midnight`}>+$1.10</span>
      </Window>
      <Window className="bg-[linear-gradient(#16264d,#24386b_60%,#5a6fa6)]">
        <Stars />
        <span className="absolute left-[12%] top-[16%] size-[30vmin] rounded-full bg-day" />
      </Window>
    </>
  );
}
