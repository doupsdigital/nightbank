import { HomePage } from "@/components/HomePage";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { TypographicManifesto } from "@/components/variants/TypographicManifesto";
import { templateMetadata } from "@/content/templates";

export const metadata = templateMetadata("typographic-manifesto");

export default function TypographicManifestoPage() {
  return (
    <HomePage
      hero={
        <>
          <Hero />
          <TypographicManifesto />
        </>
      }
      // Positioned, so it slides over the pinned scene.
      features={<div className="relative"><Features /></div>}
    />
  );
}
