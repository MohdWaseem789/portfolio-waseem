"use client";

import { useI18n } from "@/lib/i18n/context";
import type { ComponentProps, ReactNode } from "react";

type ExternalLinkProps = Omit<ComponentProps<"a">, "target" | "rel"> & {
  /** Accessible name fragment for screen readers (e.g. project title). */
  label: string;
  children: ReactNode;
};

export function ExternalLink({
  label,
  children,
  className,
  href,
  ...rest
}: ExternalLinkProps) {
  const { messages } = useI18n();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={messages.a11y.externalLink(label)}
      {...rest}
    >
      {children}
    </a>
  );
}