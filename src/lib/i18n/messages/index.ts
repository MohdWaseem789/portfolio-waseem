import type { Locale } from "../config";
import { ar } from "./ar";
import { en, type Messages } from "./en";

/** Preloaded bundles — switching locale never triggers a network fetch */
export const messagesByLocale: Record<Locale, Messages> = {
  en,
  ar,
};

export function getMessages(locale: Locale): Messages {
  return messagesByLocale[locale];
}

export type { Messages } from "./en";