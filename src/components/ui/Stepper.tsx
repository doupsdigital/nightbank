import { Minus, Plus } from "lucide-react";
import { clamp } from "@/lib/interest";

type Props = {
  label: string;
  value: number;
  display: string;
  limits: { min: number; max: number; step: number };
  onChange: (value: number) => void;
};

export function Stepper({ label, value, display, limits, onChange }: Props) {
  const { min, max, step } = limits;
  const set = (next: number) => onChange(clamp(next, min, max));
  const button =
    "grid size-12 shrink-0 place-items-center rounded-full bg-gold text-night transition-colors hover:bg-[#e6c67e] aria-disabled:cursor-not-allowed aria-disabled:bg-midnight aria-disabled:text-mist";

  return (
    <div role="group" aria-label={label}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-mist">{label}</p>
          <p className="mt-1 font-display text-3xl font-light tabular-nums">{display}</p>
        </div>
        <div className="flex gap-3">
          {/* aria-disabled keeps focus on the button when a limit is reached. */}
          <button type="button" aria-label={`Decrease ${label.toLowerCase()}`} aria-disabled={value <= min} className={button} onClick={() => set(value - step)}>
            <Minus className="size-5" />
          </button>
          <button type="button" aria-label={`Increase ${label.toLowerCase()}`} aria-disabled={value >= max} className={button} onClick={() => set(value + step)}>
            <Plus className="size-5" />
          </button>
        </div>
      </div>
      <input
        type="range"
        aria-label={label}
        aria-valuetext={display}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => set(Number(event.target.value))}
        className="mt-5 h-6 w-full cursor-pointer accent-gold"
      />
    </div>
  );
}
