"use client";

import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  localeConfig,
  isLocale,
  type Locale,
} from "./config";
import { getMessages, type Messages } from "./messages";

type I18nContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  messages: Messages;
  setLocale: (locale: Locale) => void;
  announce: string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && isLocale(stored)) return stored;
  } catch {
    /* private mode */
  }
  return DEFAULT_LOCALE;
}

export function I18nProvider({
  children,
  initialLocale = DEFAULT_LOCALE,
}: {
  children: ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [announce, setAnnounce] = useState("");

  useEffect(() => {
    setLocaleState(readStoredLocale());
  }, []);

  const { dir, htmlLang } = localeConfig[locale];
  const messages = useMemo(() => getMessages(locale), [locale]);

  useEffect(() => {
    document.documentElement.lang = htmlLang;
    document.documentElement.dir = dir;
  }, [dir, htmlLang]);

  const setLocale = useCallback((next: Locale) => {
    if (next === locale) return;
    startTransition(() => {
      setLocaleState(next);
      try {
        localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      const label = localeConfig[next].nativeLabel;
      setAnnounce(localeConfig[next].dir === "rtl" ? `تم تغيير اللغة إلى ${label}` : `Language changed to ${label}`);
    });
  }, [locale]);

  const value = useMemo(
    () => ({ locale, dir, messages, setLocale, announce }),
    [locale, dir, messages, setLocale, announce],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return ctx;
}