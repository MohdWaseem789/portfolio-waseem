"use client";

import { SectionIntro } from "@/components/ui/SectionIntro";
import { useI18n } from "@/lib/i18n/context";

export function HireTargets() {
  const { messages } = useI18n();
  const { hire } = messages;

  return (
    <section className="section-pad border-t border-[var(--line)] bg-[var(--surface)]" id="expertise">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <SectionIntro
          kicker={hire.kicker}
          title={hire.title}
          titleClassName="mt-3 max-w-3xl font-display text-3xl tracking-tight text-[var(--ink)] md:text-4xl"
        />
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
          {hire.intro}
        </p>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {hire.items.map((item) => (
            <li key={item.title} className="border-t border-[var(--line)] pt-5">
              <h3 className="font-display text-xl tracking-tight text-[var(--ink)]">{item.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">{item.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)]">{hire.footer}</p>
      </div>
    </section>
  );
}