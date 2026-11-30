"use client";

import { useI18n } from "@/lib/i18n/context";

export function Footer() {
  const { messages } = useI18n();
  const { footer, site } = messages;

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--brand)] text-[var(--on-brand)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 text-sm sm:px-6 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-display text-lg tracking-tight">{site.name}</p>
        <p className="text-[var(--on-brand-muted)]">{footer.tagline}</p>
      </div>
    </footer>
  );
}