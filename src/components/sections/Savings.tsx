"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Stepper } from "@/components/ui/Stepper";
import { savings } from "@/content/site";
import { AMOUNT, balanceAfter, firstNightInterest, MONTHS } from "@/lib/interest";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const wholeDollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function Savings() {
  const [amount, setAmount] = useState(AMOUNT.initial);
  const [months, setMonths] = useState(MONTHS.initial);

  return (
    <section id="savings" className="overflow-hidden">
      <div className="shell pb-28 lg:pb-36">
        <Reveal className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="heading">{savings.title}</h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-mist">{savings.body}</p>
            <div className="mt-12 space-y-10">
              <Stepper
                label={savings.amountLabel}
                value={amount}
                display={wholeDollars.format(amount)}
                limits={AMOUNT}
                onChange={setAmount}
              />
              <Stepper
                label={savings.termLabel}
                value={months}
                display={`${months} ${months === 1 ? "month" : "months"}`}
                limits={MONTHS}
                onChange={setMonths}
              />
            </div>
          </div>

          <div className="relative mx-auto grid aspect-square w-full max-w-[32rem] place-items-center overflow-hidden rounded-full bg-gold text-night">
            <span aria-hidden="true" className="absolute -right-[4%] -top-[4%] size-[94%] rounded-full bg-midnight" />
            <output aria-live="polite" className="relative block -translate-y-[3%] translate-x-[3%] text-center text-day">
              <span className="block text-mist">{savings.resultLabel}</span>
              <span className="mt-2 block font-display text-[clamp(2.25rem,5vw,3.75rem)] font-light leading-none tracking-tight tabular-nums">
                {dollars.format(balanceAfter(amount, months))}
              </span>
              <span className="mt-4 block text-sm">
                <span className="text-gold">{dollars.format(firstNightInterest(amount))}</span> {savings.nightLabel}
              </span>
            </output>
          </div>
        </Reveal>
        <p className="mt-12 max-w-[75ch] text-sm leading-relaxed text-mist">{savings.note}</p>
      </div>
    </section>
  );
}
