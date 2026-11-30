"use client";

import { LOCALES, localeConfig, type Locale } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/context";

export function LanguageSwitcher() {
  const { locale, setLocale, messages } = useI18n();
  const { languageGroup } = messages.a11y;

  return (
    <div
      role="group"
      aria-label={languageGroup}
      className="lang-switch flex shrink-0 rounded-sm border border-[var(--line-strong)] bg-[var(--surface)] p-0.5"
    >
      {LOCALES.map((code) => {
        const { nativeLabel } = localeConfig[code];
        const pressed = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={pressed}
            lang={localeConfig[code].htmlLang}
            className="lang-switch__btn min-h-11 min-w-11 px-3 text-sm font-medium transition-colors duration-150 data-[active=true]:bg-[var(--brand)] data-[active=true]:text-[var(--on-brand)]"
            data-active={pressed ? "true" : "false"}
            onClick={() => setLocale(code as Locale)}
          >
            {code === "ar" ? "ع" : "EN"}
            <span className="sr-only"> — {nativeLabel}</span>
          </button>
        );
      })}
    </div>
  );
}