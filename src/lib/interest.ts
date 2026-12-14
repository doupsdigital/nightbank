export const APY = 0.041;

export const AMOUNT = { min: 1_000, max: 100_000, step: 1_000, initial: 10_000 };
export const MONTHS = { min: 1, max: 60, step: 1, initial: 12 };

/** APY already includes compounding, so growth is a fractional power of one year. */
export function balanceAfter(amount: number, months: number): number {
  return amount * (1 + APY) ** (months / 12);
}

export function firstNightInterest(amount: number): number {
  return amount * ((1 + APY) ** (1 / 365) - 1);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
