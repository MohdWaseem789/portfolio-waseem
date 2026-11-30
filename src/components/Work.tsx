"use client";

import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { useI18n } from "@/lib/i18n/context";

export function Work() {
  const { messages, dir } = useI18n();
  const { work } = messages;
  const arrow = dir === "rtl" ? "←" : "→";

  return (
    <section className="section-pad border-t border-[var(--line)] bg-[var(--surface)]" id="work">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <SectionIntro kicker={work.kicker} title={work.title} />
        <ul className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {work.items.map((project) => (
            <li
              key={project.title}
              className="work-row grid gap-4 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)_minmax(0,0.85fr)] md:items-start md:gap-8"
            >
              <div>
                <h3 className="font-display text-2xl tracking-tight text-[var(--ink)]">
                  <ExternalLink
                    href={project.url}
                    label={project.title}
                    className="text-link font-display text-2xl tracking-tight transition-colors duration-200 hover:text-[var(--brand)]"
                  >
                    {project.title}
                  </ExternalLink>
                </h3>
                <p className="mt-1 text-sm text-[var(--accent)]">{project.market}</p>
                <ExternalLink
                  href={project.url}
                  label={`${work.openSite}: ${project.title}`}
                  className="text-link mt-3 inline-flex min-h-11 items-center text-sm font-medium text-[var(--brand)]"
                >
                  {work.openSite} {arrow}
                </ExternalLink>
              </div>
              <p className="text-base leading-relaxed text-[var(--ink-muted)]">{project.summary}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--ink)] md:justify-end">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}