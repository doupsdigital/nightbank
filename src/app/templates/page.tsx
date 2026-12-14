import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { templates } from "@/content/templates";

export const metadata: Metadata = { title: "Templates | Nightbank", robots: { index: false } };

export default function TemplatesPage() {
  return (
    <main id="main" className="shell min-h-svh pb-24 pt-6">
      <Link href="/" aria-label="Nightbank, original page" className="inline-flex min-h-12 items-center">
        <Logo />
      </Link>
      <h1 className="heading mt-16">Templates</h1>
      <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-mist">
        Each route is the home page with one template applied. {templates.length} so far.
      </p>
      <ol className="mt-14 border-b border-white/15">
        {templates.map((item) => (
          <li key={item.slug} className="grid gap-x-12 gap-y-6 border-t border-white/15 py-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h2 className="text-3xl font-light">{item.name}</h2>
              <p className="mt-3 max-w-[46ch] leading-relaxed text-mist">{item.effect}</p>
              <div className="mt-5 flex flex-wrap gap-x-8">
                {/* Plain anchors: a full load starts each demo from a clean state. */}
                <a href={`/${item.slug}#${item.anchor}`} className="inline-flex min-h-11 items-center gap-2 font-medium text-gold underline-offset-4 hover:underline">
                  Go to the effect <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a href={`/${item.slug}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  Open from the top
                </a>
              </div>
            </div>
            <dl className="grid content-start gap-x-6 gap-y-3 text-sm sm:grid-cols-[7rem_1fr]">
              {[
                ["Category", item.category],
                ["Applied to", item.section],
                ["Component", item.component],
                ["Pack folder", item.source],
              ].map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-mist">{label}</dt>
                  <dd className="mb-2 min-w-0 wrap-anywhere sm:mb-0">{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
    </main>
  );
}
