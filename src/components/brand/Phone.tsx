import type { ReactNode } from "react";
import { ArrowDownLeft, Coffee, Moon as MoonIcon, ShoppingBasket, TrainFront } from "lucide-react";
import { Moon } from "./Logo";

type PhoneProps = { children: ReactNode; time: string; className?: string };

export function Phone({ children, time, className = "" }: PhoneProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-72 rounded-[3rem] bg-[#1b2233] p-2.5 shadow-2xl shadow-midnight/30 ${className}`}
    >
      <div className="relative h-[36rem] overflow-hidden rounded-[2.4rem] bg-night text-day">
        <div className="flex items-center justify-between px-7 pt-4 text-xs tabular-nums">
          <span>{time}</span>
          <span className="h-5 w-20 rounded-full bg-black" />
          <span>82%</span>
        </div>
        {children}
      </div>
    </div>
  );
}

const activity = [
  { icon: MoonIcon, name: "Overnight interest", time: "While you slept", amount: "+$1.10", positive: true },
  { icon: ArrowDownLeft, name: "Studio Arden", time: "Yesterday, 11:42 PM", amount: "+$840.00", positive: true },
  { icon: ShoppingBasket, name: "Corner Market", time: "Yesterday, 7:15 PM", amount: "−$32.40" },
  { icon: TrainFront, name: "Metro", time: "Yesterday, 6:30 PM", amount: "−$2.90" },
  { icon: Coffee, name: "Early Bird Coffee", time: "Yesterday, 8:05 AM", amount: "−$4.50" },
];

/** Morning summary: the first thing the customer sees on waking up. */
export function HomeScreen() {
  return (
    <div className="px-5 pt-7">
      <div className="flex items-center justify-between">
        <p className="font-display text-lg">Good morning, Avery</p>
        <Moon className="size-7" />
      </div>
      <div className="mt-5 rounded-3xl bg-midnight p-5">
        <p className="text-xs text-mist">Total balance</p>
        <p className="mt-1 font-display text-3xl tabular-nums">$10,001.10</p>
        <p className="mt-4 text-xs text-gold">$1.10 earned overnight</p>
      </div>
      <p className="mt-6 text-sm">Recent activity</p>
      <ul className="mt-3 space-y-4">
        {activity.map(({ icon: Icon, name, time, amount, positive }) => (
          <li key={name} className="flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-midnight">
              <Icon className="size-4" strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px]">{name}</span>
              <span className="block text-[11px] text-mist">{time}</span>
            </span>
            <span className={`text-[13px] tabular-nums ${positive ? "text-gold" : ""}`}>{amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
