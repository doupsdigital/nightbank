import type { ReactNode } from "react";
import { AppShowcase } from "@/components/sections/AppShowcase";
import { Cards } from "@/components/sections/Cards";
import { Closing } from "@/components/sections/Closing";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Payments } from "@/components/sections/Payments";
import { People } from "@/components/sections/People";
import { Savings } from "@/components/sections/Savings";
import { Security } from "@/components/sections/Security";

type Section =
  | "header" | "hero" | "features" | "app" | "payments" | "people"
  | "security" | "savings" | "cards" | "faq" | "closing" | "footer";

/**
 * The page runs through one night: dark hero, daylight, then dusk and dark again.
 * Template routes pass a replacement for the sections they change.
 */
export function HomePage({
  header = <Header />,
  hero = <Hero />,
  features = <Features />,
  app = <AppShowcase />,
  payments = <Payments />,
  people = <People />,
  security = <Security />,
  savings = <Savings />,
  cards = <Cards />,
  faq = <Faq />,
  closing = <Closing />,
  footer = <Footer />,
}: Partial<Record<Section, ReactNode>>) {
  return (
    <>
      {header}
      <main id="main">
        {hero}
        {features}
        {app}
        {payments}
        {people}
        {security}
        {savings}
        {cards}
        {faq}
        {closing}
      </main>
      {footer}
    </>
  );
}
