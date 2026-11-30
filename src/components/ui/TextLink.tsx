import type { ComponentProps, ReactNode } from "react";

type TextLinkProps = ComponentProps<"a"> & {
  children: ReactNode;
};

/** In-content link with persistent underline (WCAG 2.1 AA — not color-only). */
export function TextLink({ children, className, ...rest }: TextLinkProps) {
  return (
    <a className={className ? `text-link ${className}` : "text-link"} {...rest}>
      {children}
    </a>
  );
}