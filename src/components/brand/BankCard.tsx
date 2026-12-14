import { Nfc } from "lucide-react";
import { cardholder } from "@/content/site";
import { CRESCENT_PATH } from "./Logo";

const variants = {
  midnight: {
    card: "bg-midnight text-day ring-white/15",
    disc: "fill-dusk",
    crescent: "fill-gold",
  },
  gold: {
    card: "bg-gold text-night ring-white/30",
    disc: "fill-[#e4c47f]",
    crescent: "fill-midnight",
  },
};

type Props = { variant: keyof typeof variants; className?: string };

/** Decorative: hidden from assistive tech, since nearby copy describes the card. */
export function BankCard({ variant, className = "" }: Props) {
  const style = variants[variant];
  return (
    <div
      aria-hidden="true"
      className={`@container relative aspect-[54/85.6] overflow-hidden rounded-[1.25rem] shadow-2xl shadow-black/40 ring-1 ring-inset ${style.card} ${className}`}
    >
      <svg viewBox="0 0 32 32" className="absolute -right-[34%] top-[15%] w-[115%]">
        <circle cx="16" cy="16" r="14" className={style.disc} />
        <path d={CRESCENT_PATH} className={style.crescent} />
      </svg>
      <div className="relative flex h-full flex-col justify-between p-[8cqw]">
        <div className="flex items-center justify-between">
          <span className="font-display text-[8.5cqw] leading-none tracking-tight">nightbank</span>
          <Nfc className="size-[10cqw]" strokeWidth={1.5} />
        </div>
        <div className="flex items-end justify-between text-[5.5cqw] leading-tight">
          <span>{cardholder.name}</span>
          <span className="tabular-nums">•••• {cardholder.last4}</span>
        </div>
      </div>
    </div>
  );
}
