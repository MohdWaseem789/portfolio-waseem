"use client";

import { TextLink } from "@/components/ui/TextLink";
import { useI18n } from "@/lib/i18n/context";
import { FormEvent, useId, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";
type FieldKey = "name" | "email" | "message";

type FieldErrors = Partial<Record<FieldKey, string>> & { form?: string };

function RequiredMark() {
  return (
    <span className="text-[var(--error)]" aria-hidden="true">
      {" "}
      *
    </span>
  );
}

export function ContactForm() {
  const { messages } = useI18n();
  const { contact, site } = messages;
  const { form } = contact;
  const formId = useId();
  const ids = {
    name: `${formId}-name`,
    email: `${formId}-email`,
    message: `${formId}-message`,
    nameError: `${formId}-name-error`,
    emailError: `${formId}-email-error`,
    messageError: `${formId}-message-error`,
    formError: `${formId}-form-error`,
    success: `${formId}-success`,
    hint: `${formId}-hint`,
  };

  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successMessage, setSuccessMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  function clearErrors() {
    setFieldErrors({});
    setSuccessMessage("");
    setMailtoHref("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    clearErrors();

    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const note = String(data.get("message") ?? "").trim();

    const nextErrors: FieldErrors = {};
    if (name.length < 2) nextErrors.name = form.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = form.errors.email;
    if (note.length < 10) nextErrors.message = form.errors.message;

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFieldErrors(nextErrors);
      return;
    }

    const fallbackMailto = `mailto:${site.email}?subject=${encodeURIComponent(
      `Portfolio lead: ${name}${company ? ` · ${company}` : ""}`,
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company || "Not provided"}\n\n${note}`)}`;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message: note }),
        signal: AbortSignal.timeout(15000),
      });

      const result = (await response.json()) as { error?: string; ok?: boolean };

      if (!response.ok) {
        setFieldErrors({ form: result.error || form.errors.generic });
        setMailtoHref(fallbackMailto);
        setStatus("error");
        return;
      }

      setSuccessMessage(form.success);
      formEl.reset();
      setStatus("success");
    } catch {
      setFieldErrors({ form: form.errors.network });
      setMailtoHref(fallbackMailto);
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-10 grid gap-5"
      noValidate
      aria-busy={status === "loading"}
      aria-label={contact.title}
    >
      <p className="text-sm text-[var(--ink-muted)]" id={ids.hint}>
        {form.requiredHint}
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor={ids.name}>
            {form.name}
            <RequiredMark />
          </label>
          <input
            id={ids.name}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={form.namePlaceholder}
            aria-required="true"
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={
              [ids.hint, fieldErrors.name ? ids.nameError : null].filter(Boolean).join(" ") || undefined
            }
          />
          {fieldErrors.name ? (
            <p id={ids.nameError} className="field-error" role="alert">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor={ids.email}>
            {form.email}
            <RequiredMark />
          </label>
          <input
            id={ids.email}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={form.emailPlaceholder}
            aria-required="true"
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={
              [ids.hint, fieldErrors.email ? ids.emailError : null].filter(Boolean).join(" ") || undefined
            }
          />
          {fieldErrors.email ? (
            <p id={ids.emailError} className="field-error" role="alert">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${formId}-company`}>{form.company}</label>
        <input
          id={`${formId}-company`}
          name="company"
          type="text"
          placeholder={form.companyPlaceholder}
          autoComplete="organization"
          aria-describedby={ids.hint}
        />
      </div>

      <div className="field">
        <label htmlFor={ids.message}>
          {form.message}
          <RequiredMark />
        </label>
        <textarea
          id={ids.message}
          name="message"
          required
          rows={5}
          minLength={10}
          placeholder={form.messagePlaceholder}
          aria-required="true"
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={
            [ids.hint, fieldErrors.message ? ids.messageError : null].filter(Boolean).join(" ") || undefined
          }
        />
        {fieldErrors.message ? (
          <p id={ids.messageError} className="field-error" role="alert">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {fieldErrors.form ? (
        <p id={ids.formError} className="field-error" role="alert">
          {fieldErrors.form}{" "}
          {mailtoHref ? (
            <TextLink href={mailtoHref}>{form.openEmail}</TextLink>
          ) : null}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary" disabled={status === "loading"}>
          {status === "loading" ? form.sending : form.send}
        </button>
        {successMessage ? (
          <p id={ids.success} className="text-sm text-[var(--accent-deep)]" role="status">
            {successMessage}
          </p>
        ) : null}
      </div>
    </form>
  );
}