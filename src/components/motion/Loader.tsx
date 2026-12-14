/** The midnight disc slides over the gold one and leaves the logo behind. */
export function Loader() {
  return (
    <div aria-hidden="true" className="loader pointer-events-none fixed inset-0 z-50 grid place-items-center bg-night">
      <svg viewBox="0 0 32 32" className="size-24">
        <clipPath id="loader-moon">
          <circle cx="16" cy="16" r="14" />
        </clipPath>
        <g clipPath="url(#loader-moon)">
          <circle cx="16" cy="16" r="14" className="fill-gold" />
          <circle cx="22" cy="11" r="12" className="loader-disc fill-dusk" />
        </g>
      </svg>
    </div>
  );
}
