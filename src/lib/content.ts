/**
 * Server-safe exports for metadata, sitemap, and JSON-LD (default English).
 * UI copy lives in `src/lib/i18n/messages/*` via `useI18n()`.
 */
import { en } from "./i18n/messages/en";
import { siteMeta } from "./i18n/site-meta";

export const site = {
  ...siteMeta,
  role: en.meta.role,
  title: en.meta.title,
  description: en.meta.description,
  location: en.meta.location,
};

export const seoKeywords = en.seoKeywords;

export const hero = { headline: en.hero.headline, support: en.hero.support };
export const about = {
  title: en.about.title,
  body: en.about.body,
  highlights: en.about.highlights,
};
export const hireTargets = en.hire.items;
export const gulfEdge = en.gulf.items;
export const experience = en.experience.items;
export const projects = en.work.items;
export const stack = en.stack.groups;
export const education = { degree: en.about.degree, school: en.about.school };
export const languages = en.about.spokenLanguages;
export const markets = en.about.markets;