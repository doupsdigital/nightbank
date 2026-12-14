import { Reveal } from "@/components/motion/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { faq } from "@/content/site";

export function Faq() {
  return (
    <section id="faq">
      <Reveal className="shell grid gap-12 pb-28 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:pb-36">
        <h2 className="heading">{faq.title}</h2>
        <Accordion items={faq.items} />
      </Reveal>
    </section>
  );
}
