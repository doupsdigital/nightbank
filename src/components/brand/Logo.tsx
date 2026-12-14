/** Crescent left when a midnight disc slides over a gold one. */
export const CRESCENT_PATH =
  "M29.23 20.58A14 14 0 1 1 13.88 2.16A12 12 0 0 0 29.23 20.58Z";

export function Moon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="14" className="fill-dusk" />
      <path d={CRESCENT_PATH} className="fill-gold" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Moon className="size-8" />
      <span className="font-display text-xl tracking-tight">nightbank</span>
    </span>
  );
}
