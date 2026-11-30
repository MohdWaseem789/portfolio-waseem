"use client";

import { SectionIntro } from "@/components/ui/SectionIntro";
import { useI18n } from "@/lib/i18n/context";

export function Stack() {
  const { messages } = useI18n();
  const { stack } = messages;

  return (
    <section className="section-pad border-t border-[var(--line)]" id="skills">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <SectionIntro kicker={stack.kicker} title={stack.title} description={stack.intro} />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {stack.groups.map((group) => (
            <div key={group.group} className="border-t border-[var(--line)] pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                {group.group}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="skill-pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}