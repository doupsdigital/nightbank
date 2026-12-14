import { Plus } from "lucide-react";

/** Native details elements: keyboard support and no-script behaviour come free. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-white/15 border-y border-white/15">
      {items.map((item, i) => (
        <details key={item.q} name="faq" open={i === 0} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus className="size-5 shrink-0 text-gold transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="max-w-[60ch] pb-7 leading-relaxed text-mist">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
