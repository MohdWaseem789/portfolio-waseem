"use client";

import { SectionIntro } from "@/components/ui/SectionIntro";
import { useI18n } from "@/lib/i18n/context";

export function GulfEdge() {
  const { messages } = useI18n();
  const { gulf } = messages;

  return (
    <section className="section-pad border-t border-[var(--line)]" id="gulf">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <SectionIntro kicker={gulf.kicker} title={gulf.title} description={gulf.intro} />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {gulf.items.map((item) => (
            <li key={item.title} className="border-t border-[var(--line)] pt-5">
              <h3 className="font-display text-xl tracking-tight text-[var(--ink)]">{item.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}