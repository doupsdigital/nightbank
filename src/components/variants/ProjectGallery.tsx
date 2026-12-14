"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { nightGallery, people } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const { stories } = nightGallery;
const COUNT = stories.length;
const START = 2;

const DURATION = 0.55;
const FADE_OUT = 0.14;
const FADE_IN = 0.22;

// How many cards show on each side of the open one, and how wide that one is.
const modes = [
  { query: "(min-width: 961px)", side: 2, ratio: 0.52 },
  { query: "(min-width: 621px)", side: 1, ratio: 0.68 },
  { query: "all", side: 1, ratio: 0.74 },
];

const wrap = (index: number) => ((index % COUNT) + COUNT) % COUNT;
/** Shortest signed distance around the ring: 0 is the open card, 1 the next. */
const offsetFrom = (index: number, center: number) =>
  wrap(index - center + Math.floor(COUNT / 2)) - Math.floor(COUNT / 2);

/** Sky and light outside each customer's window, from dusk round to morning. */
const skies = [
  { sky: "linear-gradient(#24386b,#8fa0c9 45%,#eac98a)", light: "bg-gold", size: "30%", top: "15%" },
  { sky: "linear-gradient(#16264d,#24386b 55%,#5a6fa6)", light: "bg-day", size: "14%", top: "23%" },
  { sky: "linear-gradient(#070b16,#16264d)", light: "bg-day", size: "22%", top: "13%" },
  { sky: "linear-gradient(#070b16,#101b38)", light: "bg-gold", size: "18%", top: "9%" },
  { sky: "linear-gradient(#0b1226,#24386b)", light: "bg-day", size: "16%", top: "17%" },
  { sky: "linear-gradient(#16264d,#24386b 60%,#5a6fa6)", light: "bg-gold", size: "16%", top: "20%" },
  { sky: "linear-gradient(#24386b,#6478ad 60%,#b9a98f)", light: "bg-day", size: "12%", top: "27%" },
  { sky: "linear-gradient(#5a74b5,#a9b9dd 50%,#eac98a)", light: "bg-gold", size: "34%", top: "9%" },
];

export function ProjectGallery() {
  const track = useRef<HTMLDivElement>(null);
  const select = useRef<(index: number, focus?: boolean) => void>(() => {});
  const [active, setActive] = useState(START);

  useGSAP((_, contextSafe) => {
    const el = track.current;
    if (!el || !contextSafe) return;
    const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el).map((card) => ({
      card,
      content: card.querySelector("[data-content]"),
      label: card.querySelector("[data-label]"),
    }));

    let current = START;
    let side = 0;
    let width = 0;
    let open = 0;
    let closed = 0;
    let gap = 0;
    let timeline: gsap.core.Timeline | undefined;

    const geometry = (offset: number) => {
      const left = (width - open) / 2;
      return offset <= 0
        ? { x: left + offset * (closed + gap), width: offset === 0 ? open : closed }
        : { x: left + open + gap + (offset - 1) * (closed + gap), width: closed };
    };

    const settle = () => {
      timeline = undefined;
      cards.forEach(({ card, content, label }, i) => {
        const offset = offsetFrom(i, current);
        gsap.set(card, { ...geometry(offset), autoAlpha: Math.abs(offset) <= side ? 1 : 0, autoRound: false });
        gsap.set(content, { autoAlpha: offset === 0 ? 1 : 0, y: offset === 0 ? 0 : 12 });
        gsap.set(label, { opacity: offset === 0 ? 0 : 1 });
      });
    };

    const measure = contextSafe(() => {
      if (!el.clientWidth || el.clientWidth === width) return;
      timeline?.kill();
      const mode = modes.find(({ query }) => matchMedia(query).matches) ?? modes[2];
      width = el.clientWidth;
      side = mode.side;
      gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      open = width * mode.ratio;
      closed = (width - open - 2 * side * gap) / (2 * side);
      el.style.setProperty("--open", `${open}px`);
      settle();
    });

    select.current = contextSafe((index: number, focus = false) => {
      const next = wrap(index);
      const delta = offsetFrom(next, current);
      // One move at a time: the cards are mid-flight until it settles.
      if (timeline || delta === 0 || Math.abs(delta) > side) return;
      const previous = current;
      current = next;
      setActive(next);
      if (focus) cards[next].card.querySelector("button")?.focus({ preventScroll: true });
      if (!matchMedia(MOTION_OK).matches) return settle();

      timeline = gsap.timeline({ onComplete: settle });
      cards.forEach(({ card, content, label }, i) => {
        const from = offsetFrom(i, previous);
        const to = offsetFrom(i, next);
        const wasVisible = Math.abs(from) <= side;
        if (wasVisible || Math.abs(to) <= side) {
          // Incoming cards start just outside the edge; visible ones never jump.
          if (!wasVisible) gsap.set(card, { ...geometry(to + delta), autoAlpha: 1, autoRound: false });
          timeline?.to(card, { ...geometry(wasVisible ? from - delta : to), autoRound: false, duration: DURATION, ease: "power3.inOut" }, 0);
        }
        timeline?.to(label, { opacity: i === next ? 0 : 1, duration: FADE_OUT }, 0);
        if (i === previous) timeline?.to(content, { autoAlpha: 0, y: 12, duration: FADE_OUT, ease: "power2.out" }, 0);
      });
      timeline.to(cards[next].content, { autoAlpha: 1, y: 0, duration: FADE_IN, ease: "power2.out" }, DURATION - FADE_IN);
    });

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, { scope: track });

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    select.current(active + step, true);
  };

  return (
    <section id="people" className="bg-day text-midnight">
      <div className="shell pb-24 lg:pb-28">
        <Reveal className="max-w-3xl">
          <h2 className="heading">{people.title}</h2>
          <p className="mt-5 text-lg text-slate">{nightGallery.body}</p>
        </Reveal>
        {/* Without scripts this is a plain row that scrolls sideways. */}
        <div
          ref={track}
          role="group"
          aria-label="Customers by hour of the night"
          onKeyDown={onKeyDown}
          className="relative mt-14 flex h-[28rem] gap-1.5 overflow-x-auto [--open:100%] sm:gap-3 lg:h-[clamp(26rem,38vw,33rem)] lg:gap-4 scripted:overflow-hidden"
        >
          {stories.map((story, i) => (
            <article
              key={story.name}
              data-card
              className="group relative h-full w-[74%] shrink-0 overflow-hidden rounded-2xl text-day sm:rounded-[2rem] scripted:invisible scripted:absolute scripted:left-0 scripted:top-0 scripted:w-0"
            >
              {/* As wide as the open card, so closing one crops the sky instead of squeezing it. */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-1/2 w-(--open) -translate-x-1/2"
                style={{ background: skies[i].sky }}
              >
                <span
                  className={`absolute left-1/2 aspect-square -translate-x-1/2 rounded-full ${skies[i].light}`}
                  style={{ width: skies[i].size, top: skies[i].top }}
                />
              </div>
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(transparent_40%,rgb(7_11_22/0.7)_64%,rgb(7_11_22/0.94))]" />
              <span
                data-label
                aria-hidden="true"
                className="absolute inset-x-0 bottom-6 hidden place-items-center font-display text-lg font-light tabular-nums scripted:grid sm:text-2xl"
              >
                <span className="rotate-180 [writing-mode:vertical-rl]">{story.time}</span>
              </span>
              <div data-content className="pointer-events-none absolute bottom-5 left-5 w-[calc(var(--open)-2.5rem)] sm:bottom-9 sm:left-9 sm:w-[calc(var(--open)-4.5rem)]">
                <p className="font-display text-xl font-light tabular-nums text-gold sm:text-2xl">{story.time}</p>
                <blockquote className="mt-3 max-w-[30ch] font-display text-[1.375rem] font-light leading-snug sm:text-3xl">“{story.quote}”</blockquote>
                <p className="mt-4 text-mist">{story.name}, {story.role.toLowerCase()}</p>
              </div>
              <button
                type="button"
                aria-label={`${story.name}, ${story.time}`}
                aria-pressed={i === active}
                tabIndex={i === active ? 0 : -1}
                onClick={() => select.current(i)}
                className="absolute inset-0 hidden size-full rounded-[inherit] ring-inset ring-white/60 transition-shadow hover:ring-2 focus-visible:-outline-offset-6 aria-pressed:cursor-default aria-pressed:ring-0 scripted:block"
              />
            </article>
          ))}
        </div>
        <p role="status" className="sr-only">{`${stories[active].name}, ${active + 1} of ${COUNT}`}</p>
      </div>
    </section>
  );
}
