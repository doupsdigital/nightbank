import { Reveal } from "@/components/motion/Reveal";
import { people } from "@/content/site";

// Each disc is the sky outside the customer's window when they open the app.
const skies: Record<string, { sky: string; light: string }> = {
  dawn: {
    sky: "bg-[linear-gradient(#24386b,#8fa0c9_55%,#eac98a)] text-night",
    light: "bottom-[-16%] left-1/2 size-1/2 -translate-x-1/2 bg-gold",
  },
  night: {
    sky: "bg-[linear-gradient(#070b16,#16264d)] text-day",
    light: "right-[22%] top-[14%] size-[22%] bg-day",
  },
  "small-hours": {
    sky: "bg-[linear-gradient(#16264d,#24386b_60%,#5a6fa6)] text-day",
    light: "bottom-[14%] left-[20%] size-[16%] bg-gold",
  },
};

export function People() {
  return (
    <section id="people" className="bg-day text-midnight">
      <div className="shell pb-24 lg:pb-28">
        <Reveal className="max-w-3xl">
          <h2 className="heading">{people.title}</h2>
          <p className="mt-5 text-lg text-slate">{people.body}</p>
        </Reveal>
        <Reveal className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-14">
          {people.stories.map((story) => {
            const look = skies[story.sky];
            return (
              <figure key={story.name}>
                <div className={`relative grid aspect-square w-full max-w-60 md:max-w-80 place-items-center overflow-hidden rounded-full ${look.sky}`}>
                  <span aria-hidden="true" className={`absolute rounded-full ${look.light}`} />
                  <span className="relative font-display text-4xl font-light tabular-nums lg:text-5xl">{story.time}</span>
                </div>
                <blockquote className="mt-8 font-display text-xl font-light leading-snug lg:text-2xl">
                  “{story.quote}”
                </blockquote>
                <figcaption className="mt-4 text-slate">
                  {story.name}, {story.role.toLowerCase()}
                </figcaption>
              </figure>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
