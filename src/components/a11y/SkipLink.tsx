"use client";

import { useI18n } from "@/lib/i18n/context";

export function SkipLink() {
  const { messages } = useI18n();
  return (
    <a href="#main" className="skip-link">
      {messages.a11y.skipToContent}
    </a>
  );
}