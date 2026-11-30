"use client";

import { SectionIntro } from "@/components/ui/SectionIntro";
import { useI18n } from "@/lib/i18n/context";

export function About() {
  const { messages } = useI18n();
  const { about, meta } = messages;

  return (
    <section className="section-pad border-t border-[var(--line)] bg-[var(--surface)]" id="about">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <SectionIntro kicker={about.kicker} title={about.title} />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
              {about.body}
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[var(--ink)]">
              {about.markets.map((market) => (
                <li key={market} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
                  {market}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <dl className="grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-6 lg:border-t-0 lg:pt-0">
              {about.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-base text-[var(--ink)]">{item.value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-[var(--line)] pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                {about.educationLabel}
              </p>
              <p className="mt-2 text-base text-[var(--ink)]">{about.degree}</p>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">{about.school}</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                {about.languagesLabel}
              </p>
              <p className="mt-2 text-sm text-[var(--ink-muted)]">
                {about.spokenLanguages.join(" · ")}
              </p>
              <p className="mt-5 text-sm text-[var(--ink-muted)]">{meta.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}