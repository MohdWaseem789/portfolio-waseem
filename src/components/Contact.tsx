"use client";

import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { TextLink } from "@/components/ui/TextLink";
import { useI18n } from "@/lib/i18n/context";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const { messages } = useI18n();
  const { contact, site } = messages;

  return (
    <section className="section-pad border-t border-[var(--line)] bg-[var(--surface)]" id="contact">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:px-8">
        <div>
          <SectionIntro
            kicker={contact.kicker}
            title={contact.title}
            titleClassName="mt-3 font-display text-3xl tracking-tight text-[var(--ink)] md:text-4xl"
          />
          <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--ink-muted)]">
            {contact.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ExternalLink
              href={site.whatsapp}
              className="btn-primary"
              label={contact.whatsapp}
            >
              {contact.whatsapp}
            </ExternalLink>
            <a href={`mailto:${site.email}`} className="btn-secondary">
              {contact.email}
            </a>
            <a href={site.resumeUrl} className="btn-secondary" download>
              {contact.resume}
            </a>
          </div>
          <div className="mt-6 space-y-2 text-sm text-[var(--ink-muted)]">
            <p>
              <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
            </p>
            <p>
              <TextLink href={site.phoneHref}>{site.phone}</TextLink>
            </p>
            <p>
              <ExternalLink href={site.linkedin} label="LinkedIn">
                LinkedIn
              </ExternalLink>
              {" · "}
              <ExternalLink href={site.github} label="GitHub">
                GitHub
              </ExternalLink>
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}