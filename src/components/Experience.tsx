"use client";

import { SectionIntro } from "@/components/ui/SectionIntro";
import { useI18n } from "@/lib/i18n/context";

export function Experience() {
  const { messages } = useI18n();
  const { experience } = messages;

  return (
    <section className="section-pad border-t border-[var(--line)]" id="experience">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <SectionIntro kicker={experience.kicker} title={experience.title} />
        <ul className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {experience.items.map((job) => (
            <li key={job.company} className="exp-row py-9">
              <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-10">
                <div>
                  <h3 className="font-display text-2xl tracking-tight text-[var(--ink)]">
                    {job.company}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[var(--brand)]">{job.role}</p>
                  <p className="mt-2 text-sm text-[var(--ink-muted)]">
                    {job.period}
                    <span className="mx-2 text-[var(--line)]" aria-hidden="true">
                      |
                    </span>
                    {job.place}
                  </p>
                </div>
                <ul className="space-y-3 text-base leading-relaxed text-[var(--ink-muted)]">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}