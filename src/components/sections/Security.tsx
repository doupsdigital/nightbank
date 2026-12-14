"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { BellRing, Fingerprint, Headset, Pause, Play, Snowflake } from "lucide-react";
import { BankCard } from "@/components/brand/BankCard";
import { Reveal } from "@/components/motion/Reveal";
import { security } from "@/content/site";
import { MOTION_OK } from "@/lib/gsap";

const ROTATE_MS = 5000;
const icons = [Snowflake, Fingerprint, BellRing, Headset];
const visuals = [FreezeVisual, AccessVisual, AlertVisual, SupportVisual];

export function Security() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const decided = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        // Start on first view, unless the visitor prefers less motion or already chose a tab.
        if (entry.isIntersecting && !decided.current) {
          decided.current = true;
          setPlaying(window.matchMedia(MOTION_OK).matches);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || held || !visible) return;
    const timer = setTimeout(() => setActive((active + 1) % security.tabs.length), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [active, playing, held, visible]);

  const choose = (index: number) => {
    decided.current = true;
    setPlaying(false);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = security.tabs.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="security">
      <div aria-hidden="true" className="bg-sunset h-72 sm:h-96" />
      <div ref={root} className="shell pb-28 pt-8 lg:pb-36">
        <Reveal className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="heading">{security.title}</h2>
            <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-mist">{security.body}</p>

            <div className="mt-10 flex items-center gap-2 sm:gap-3">
              <div
                role="tablist"
                aria-label="Security features"
                className="flex gap-2 sm:gap-3"
                onKeyDown={onKeyDown}
                onMouseEnter={() => setHeld(true)}
                onMouseLeave={() => setHeld(false)}
                onFocus={() => setHeld(true)}
                onBlur={() => setHeld(false)}
              >
                {security.tabs.map((tab, i) => {
                  const Icon = icons[i];
                  const selected = i === active;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`tab-${tab.id}`}
                      aria-controls={`panel-${tab.id}`}
                      aria-selected={selected}
                      aria-label={tab.label}
                      title={tab.label}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => choose(i)}
                      className={`grid size-14 place-items-center rounded-full transition-colors duration-300 ${selected ? "bg-gold text-night" : "bg-midnight text-day hover:bg-dusk"}`}
                    >
                      <Icon className="size-6" strokeWidth={1.5} />
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  decided.current = true;
                  setPlaying(!playing);
                }}
                aria-label={playing ? "Pause rotation" : "Play rotation"}
                className="grid size-11 place-items-center rounded-full text-mist hover:text-day"
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
            </div>

            {/* Panels share one grid cell, so the tallest sets the height and nothing jumps. */}
            <div className="mt-10 grid">
              {security.tabs.map((tab, i) => (
                <div
                  key={tab.id}
                  role="tabpanel"
                  id={`panel-${tab.id}`}
                  aria-labelledby={`tab-${tab.id}`}
                  tabIndex={i === active ? 0 : -1}
                  className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-500 ${i === active ? "" : "invisible opacity-0"}`}
                >
                  <h3 className="text-3xl font-light">{tab.title}</h3>
                  <p className="mt-3 max-w-[44ch] leading-relaxed text-mist">{tab.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[30rem] overflow-hidden rounded-full bg-midnight">
            {visuals.map((Visual, i) => (
              <div
                key={i}
                className={`absolute inset-0 grid place-items-center transition-[opacity,scale] duration-700 ${i === active ? "" : "scale-90 opacity-0"}`}
              >
                <Visual />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FreezeVisual() {
  return (
    <div className="relative w-[46%] -rotate-6">
      <BankCard variant="gold" className="opacity-35 grayscale" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-24 place-items-center rounded-full bg-day text-midnight">
          <Snowflake className="size-11" strokeWidth={1.25} />
        </span>
      </span>
    </div>
  );
}

function AccessVisual() {
  return (
    <div className="grid size-[70%] place-items-center rounded-full bg-dusk/50">
      <div className="grid size-[72%] place-items-center rounded-full bg-dusk">
        <Fingerprint className="size-1/2 text-gold" strokeWidth={1} />
      </div>
    </div>
  );
}

function AlertVisual() {
  return (
    <div className="w-[74%] space-y-3 text-sm sm:text-base">
      <div className="rounded-3xl bg-day p-4 text-midnight sm:p-5">
        <p className="font-medium">$212.00 at Voltage Electronics</p>
        <p className="mt-1 text-slate">3:14 AM. Was this you?</p>
        <div className="mt-4 grid grid-cols-2 gap-2 text-center font-medium">
          <span className="rounded-full bg-white py-2">Yes</span>
          <span className="rounded-full bg-gold py-2 text-night">Stop it</span>
        </div>
      </div>
      <div className="mx-6 rounded-3xl bg-dusk p-4 text-center">Payment stopped. Go back to sleep.</div>
    </div>
  );
}

function SupportVisual() {
  return (
    <div className="flex w-[74%] flex-col gap-3 text-sm sm:text-base">
      <p className="max-w-[85%] self-end rounded-3xl rounded-br-md bg-gold px-5 py-3 text-night">Hi, is anyone there?</p>
      <p className="max-w-[85%] self-start rounded-3xl rounded-bl-md bg-dusk px-5 py-3">Always. I’m Noor. What’s keeping you up?</p>
      <p className="self-start px-2 text-xs text-mist">3:02 AM, answered in 20 seconds</p>
    </div>
  );
}
