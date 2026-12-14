import { HomeScreen, Phone } from "@/components/brand/Phone";
import { Reveal } from "@/components/motion/Reveal";
import { PointList } from "@/components/ui/PointList";
import { app } from "@/content/site";

export function AppShowcase() {
  return (
    <section id="app" className="overflow-hidden bg-day text-midnight">
      <div className="shell grid items-center gap-16 pb-28 lg:grid-cols-2 lg:pb-36">
        <Reveal className="relative grid place-items-center">
          <div aria-hidden="true" className="col-start-1 row-start-1 aspect-square w-full max-w-[34rem] rounded-full bg-[#dbe2ef]" />
          <Phone time="6:58" className="col-start-1 row-start-1">
            <HomeScreen />
          </Phone>
        </Reveal>
        <Reveal>
          <h2 className="heading">{app.title}</h2>
          <p className="mt-5 text-lg text-slate">{app.body}</p>
          <PointList items={app.points} className="mt-12 space-y-8" />
        </Reveal>
      </div>
    </section>
  );
}
