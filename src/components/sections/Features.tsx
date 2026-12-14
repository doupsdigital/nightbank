import { ArrowRight, Landmark } from "lucide-react";
import { BankCard } from "@/components/brand/BankCard";
import { Reveal } from "@/components/motion/Reveal";
import { features } from "@/content/site";

const rates = [["EUR", "0.92"], ["GBP", "0.79"], ["JPY", "156.20"]];

export function Features() {
  const [account, transfers, exchange, virtual, fees] = features.items;
  const cell = "relative flex flex-col overflow-hidden rounded-[2rem] p-7 sm:p-8";
  return (
    <section id="features" className="bg-day text-midnight">
      <div aria-hidden="true" className="bg-sunrise h-72 sm:h-96" />
      <div className="shell pb-28 pt-12 lg:pb-36">
        <Reveal className="grid items-end gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <h2 className="heading">{features.title}</h2>
          <div>
            <p className="text-lg leading-relaxed text-slate">{features.body}</p>
            <a href={features.faqLink.href} className="mt-3 inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline">
              {features.faqLink.label} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          <article className={`${cell} justify-between gap-16 bg-white lg:col-span-2`}>
            <Landmark className="size-9" strokeWidth={1.25} aria-hidden="true" />
            <Copy {...account} />
          </article>

          <article className={`${cell} justify-between gap-12 bg-midnight text-day lg:col-span-4`}>
            <div aria-hidden="true" className="flex items-center gap-4 font-display text-[clamp(1.5rem,3.4vw,2.75rem)] font-light tabular-nums sm:gap-6">
              <span>3:00 AM</span>
              <span className="relative h-px flex-1 bg-white/30">
                <span className="absolute right-0 top-1/2 size-3 -translate-y-1/2 rounded-full bg-gold" />
              </span>
              <span className="text-gold">3:00 AM</span>
            </div>
            <Copy {...transfers} tone="text-mist" />
          </article>

          <article className={`${cell} justify-between gap-10 bg-white lg:col-span-2`}>
            <dl aria-hidden="true" className="space-y-2 font-display text-2xl font-light tabular-nums">
              {rates.map(([code, rate]) => (
                <div key={code} className="flex justify-between">
                  <dt>{code}</dt>
                  <dd>{rate}</dd>
                </div>
              ))}
            </dl>
            <Copy {...exchange} />
          </article>

          <article className={`${cell} justify-end bg-white pt-52 sm:pt-52 lg:col-span-2`}>
            <BankCard variant="midnight" className="absolute! -top-28 left-1/2 w-52 -translate-x-1/2 rotate-[24deg]" />
            <div className="relative -mx-8 -mb-8 bg-white px-8 pb-8 pt-6">
              <Copy {...virtual} />
            </div>
          </article>

          <article className={`${cell} justify-between gap-10 bg-gold text-night md:col-span-2 lg:col-span-2`}>
            <span aria-hidden="true" className="font-display text-8xl font-light leading-none">$0</span>
            <Copy {...fees} tone="" />
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function Copy({ title, body, tone = "text-slate" }: { title: string; body: string; tone?: string }) {
  return (
    <div>
      <h3 className="text-2xl">{title}</h3>
      <p className={`mt-2 max-w-[42ch] leading-relaxed ${tone}`}>{body}</p>
    </div>
  );
}
