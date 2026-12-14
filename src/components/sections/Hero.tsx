import { Fingerprint, ShieldCheck, Smartphone } from "lucide-react";
import { BankCard } from "@/components/brand/BankCard";
import { Moon } from "@/components/brand/Logo";
import { SkyBackground } from "@/components/motion/SkyBackground";
import { ButtonLink } from "@/components/ui/Button";
import { cta, hero } from "@/content/site";

const badges = [
  { icon: Smartphone, position: "left-[2%] top-[58%]" },
  { icon: Fingerprint, position: "right-[6%] top-[10%]" },
  { icon: ShieldCheck, position: "bottom-[2%] left-[52%]" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <SkyBackground />
      <div className="shell relative grid min-h-svh items-center gap-14 pb-20 pt-32 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
        <div>
          <h1 className="animate-rise [animation-delay:var(--intro)] text-[clamp(2.75rem,5vw,4.25rem)] font-light leading-[1.05] tracking-tight">
            {hero.title[0]}{" "}
            <Moon className="inline-block size-[0.85em] -translate-y-[0.06em]" />
            <span className="block">{hero.title[1]}</span>
          </h1>
          <p className="animate-rise [animation-delay:calc(var(--intro)+0.1s)] mt-6 max-w-[46ch] text-lg leading-relaxed text-mist">{hero.body}</p>
          <div className="animate-rise [animation-delay:calc(var(--intro)+0.2s)] mt-9 flex flex-wrap gap-3">
            <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="outline">
              {hero.secondary.label}
            </ButtonLink>
          </div>
          <dl className="animate-rise [animation-delay:calc(var(--intro)+0.3s)] mt-14 grid max-w-md grid-cols-3 gap-4">
            {hero.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end">
                <dt className="text-sm text-mist">{fact.label}</dt>
                <dd className="font-display text-2xl tabular-nums">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div aria-hidden="true" className="relative animate-rise [animation-delay:calc(var(--intro)+0.15s)] mx-auto aspect-square w-full max-w-[32rem] perspective-[1100px]">
          <div className="absolute right-[10%] top-[16%] w-[45%] animate-drift-alt [transform:rotate(16deg)]">
            <BankCard variant="gold" />
          </div>
          <div className="absolute left-[12%] top-[9%] w-[48%] animate-drift [transform:rotate(-14deg)]">
            <BankCard variant="midnight" />
          </div>
          {badges.map(({ icon: Icon, position }) => (
            <span
              key={position}
              className={`absolute grid size-14 place-items-center rounded-full bg-day text-midnight shadow-lg shadow-black/30 ${position}`}
            >
              <Icon className="size-6" strokeWidth={1.5} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
