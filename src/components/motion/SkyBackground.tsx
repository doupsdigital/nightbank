// Golden-ratio spacing spreads the stars evenly and renders the same on server and client.
const stars = Array.from({ length: 90 }, (_, i) => ({
  x: (i * 61.803) % 100,
  y: (i * 37.709 + (i % 7) * 3.1) % 100,
  size: i % 9 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
  delay: (i % 8) * 0.6,
}))
  // Keep the copy area clear: a star beside a word reads as stray punctuation.
  .filter((star) => star.y > 10 && (star.x > 56 || star.y > 88));

export function SkyBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -right-[10%] top-1/2 size-[60rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--color-midnight),transparent_68%)]" />
      {stars.map((star, i) => (
        <span
          key={i}
          className={`absolute rounded-full bg-day ${star.size > 1 ? "animate-twinkle" : "opacity-60"}`}
          style={{
            left: `${star.x.toFixed(2)}%`,
            top: `${star.y.toFixed(2)}%`,
            width: star.size,
            height: star.size,
            animationDelay: `-${star.delay.toFixed(1)}s`,
          }}
        />
      ))}
    </div>
  );
}
