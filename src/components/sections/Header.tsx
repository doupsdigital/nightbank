"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cta, nav } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 ${open ? "bg-night" : scrolled ? "bg-night transition-colors duration-300" : "transition-colors duration-300"}`}
    >
      <div className="shell flex h-20 items-center justify-between">
        <a href="#top" aria-label="Nightbank, back to top">
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-mist transition-colors hover:text-day">
              {item.label}
            </a>
          ))}
          <ButtonLink href={cta.href} variant="outline" className="min-h-11 px-5 text-sm">
            {cta.label}
          </ButtonLink>
        </nav>
        <button
          type="button"
          className="-mr-2 grid size-12 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="shell h-[calc(100dvh-5rem)] overflow-y-auto pb-8 md:hidden"
      >
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className="block py-4 font-display text-3xl font-light"
          >
            {item.label}
          </a>
        ))}
        <ButtonLink href={cta.href} onClick={() => setOpen(false)} className="mt-6 w-full">
          {cta.label}
        </ButtonLink>
      </nav>
    </header>
  );
}
