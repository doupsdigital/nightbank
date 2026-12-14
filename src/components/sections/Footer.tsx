"use client";

import { useState, type FormEvent } from "react";
import { Logo } from "@/components/brand/Logo";
import { footer, nav, site } from "@/content/site";

export function Footer() {
  const [sent, setSent] = useState(false);
  const { newsletter } = footer;

  // Demo only: the address never leaves the page.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  };

  return (
    <footer className="relative bg-night">
      <div className="shell py-16">
        <div className="grid gap-12 border-t border-white/15 pt-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Logo />
            <nav aria-label="Footer" className="mt-8 flex flex-wrap gap-x-7">
              {[...nav, { label: "Questions", href: "#faq" }].map((item) => (
                <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center text-mist hover:text-day">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <form onSubmit={onSubmit}>
            <h2 className="text-2xl font-light">{newsletter.title}</h2>
            <label htmlFor="newsletter-email" className="mt-6 block text-sm text-mist">{newsletter.label}</label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="min-h-12 min-w-0 flex-1 rounded-full bg-midnight px-5 placeholder:text-mist"
              />
              <button type="submit" className="min-h-12 rounded-full bg-gold px-6 font-medium text-night transition-colors hover:bg-[#e6c67e]">
                {newsletter.button}
              </button>
            </div>
            <p role="status" className="mt-3 min-h-6 text-sm text-mist">{sent && newsletter.success}</p>
          </form>
        </div>
        <p className="mt-12 text-sm text-mist">{site.disclaimer}</p>
      </div>
    </footer>
  );
}
