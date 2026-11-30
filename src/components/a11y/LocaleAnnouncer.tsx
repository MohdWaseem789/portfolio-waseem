"use client";

import { useI18n } from "@/lib/i18n/context";

export function LocaleAnnouncer() {
  const { announce } = useI18n();
  return (
    <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {announce}
    </div>
  );
}