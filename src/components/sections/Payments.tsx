import { Check } from "lucide-react";
import { BankCard } from "@/components/brand/BankCard";
import { Phone } from "@/components/brand/Phone";
import { Reveal } from "@/components/motion/Reveal";
import { PointList } from "@/components/ui/PointList";
import { payments } from "@/content/site";

export function Payments() {
  return (
    <section id="payments" className="bg-day text-midnight">
      <div className="shell pb-28 lg:pb-36">
        <Reveal>
          <div className="relative grid overflow-hidden rounded-[2.5rem] bg-white md:grid-cols-[1.2fr_1fr]">
            <div className="p-8 pb-12 sm:p-12 lg:p-16">
              <h2 className="heading">{payments.title}</h2>
              <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-slate">{payments.body}</p>
              <p className="mt-8 text-slate">Works with</p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {payments.wallets.map((wallet) => (
                  <li key={wallet} className="rounded-full bg-day px-5 py-2.5 font-medium">{wallet}</li>
                ))}
              </ul>
            </div>
            <div className="relative h-[26rem] md:h-auto">
              <Phone time="11:08" className="absolute! left-1/2 top-4 -translate-x-1/2 md:top-12">
                <PayScreen />
              </Phone>
            </div>
          </div>
          <PointList items={payments.points} className="mt-12 grid gap-10 md:grid-cols-3" />
        </Reveal>
      </div>
    </section>
  );
}

function PayScreen() {
  return (
    <div className="flex flex-col items-center px-5 pt-8 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-gold text-night">
        <Check className="size-7" />
      </span>
      <p className="mt-4 font-display text-4xl font-light tabular-nums">$18.20</p>
      <p className="mt-1 text-sm text-mist">Paid to Late Noodle</p>
      <BankCard variant="gold" className="mt-7 w-52" />
    </div>
  );
}
