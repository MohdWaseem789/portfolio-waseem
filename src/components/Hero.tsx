"use client";

import { ExternalLink } from "@/components/ui/ExternalLink";
import { useI18n } from "@/lib/i18n/context";

export function Hero() {
  const { messages } = useI18n();
  const { hero, meta, site } = messages;

  return (
    <section id="top" className="hero-panel relative overflow-hidden">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[90svh] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 md:px-8 md:py-24">
        <p className="hero-enter section-kicker">{meta.role}</p>
        <p className="hero-enter hero-enter-delay-1 mt-5 font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl md:text-6xl lg:text-7xl">
          {site.name}
        </p>
        <h1 className="hero-enter hero-enter-delay-2 mt-6 max-w-3xl text-xl leading-snug text-[var(--ink)] sm:text-2xl md:text-3xl lg:text-4xl">
          {hero.headline}
        </h1>
        <p className="hero-enter hero-enter-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
          {hero.support}
        </p>
        <p className="hero-enter hero-enter-delay-3 mt-4 text-sm text-[var(--ink-muted)]">
          {meta.location}
        </p>
        <div className="hero-enter hero-enter-delay-3 mt-8 flex flex-wrap gap-3">
          <ExternalLink href={site.whatsapp} className="btn-primary" label={hero.whatsapp}>
            {hero.whatsapp}
          </ExternalLink>
          <a href="#expertise" className="btn-secondary">
            {hero.viewExpertise}
          </a>
          <a href={site.resumeUrl} className="btn-secondary" download>
            {hero.downloadResume}
          </a>
        </div>

        <ul className="hero-enter hero-enter-delay-3 mt-14 grid gap-6 border-t border-[var(--line)] pt-8 sm:grid-cols-3">
          {hero.pillars.map((pillar) => (
            <li key={pillar.title}>
              <p className="font-display text-lg tracking-tight text-[var(--ink)]">{pillar.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{pillar.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}