type Props = { items: { title: string; body: string }[]; className?: string; tone?: "light" | "dark" };

export function PointList({ items, className = "", tone = "light" }: Props) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="text-xl">{item.title}</h3>
          <p className={`mt-2 max-w-[44ch] leading-relaxed ${tone === "light" ? "text-slate" : "text-mist"}`}>
            {item.body}
          </p>
        </li>
      ))}
    </ul>
  );
}
