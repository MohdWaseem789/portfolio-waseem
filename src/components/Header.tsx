"use client";

import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useI18n } from "@/lib/i18n/context";
import { useCallback, useEffect, useId, useRef, useState } from "react";

const navHrefs = [
  { href: "#about", key: "about" as const },
  { href: "#expertise", key: "expertise" as const },
  { href: "#gulf", key: "gulf" as const },
  { href: "#experience", key: "experience" as const },
  { href: "#work", key: "work" as const },
  { href: "#skills", key: "skills" as const },
  { href: "#contact", key: "contact" as const },
];

export function Header() {
  const { messages } = useI18n();
  const { nav, a11y, site } = messages;
  const menuId = useId();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  const closeMenu = useCallback((returnFocus = true) => {
    setMenuOpen(false);
    if (returnFocus) {
      requestAnimationFrame(() => menuButtonRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) closeMenu(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [closeMenu]);

  useEffect(() => {
    if (!menuOpen || !mobileNavRef.current) return;

    const panel = mobileNavRef.current;
    const focusable = panel.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Tab" || focusable.length === 0) return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }

    panel.addEventListener("keydown", onKeyDown);
    return () => panel.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header sticky top-0 z-30 border-b border-[var(--line)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6 md:gap-4 md:px-8 md:py-4">
        <a
          href="#top"
          className="min-h-11 font-display text-base font-semibold tracking-tight text-[var(--ink)] md:text-lg"
        >
          {site.name}
        </a>

        <div className="ms-auto flex items-center gap-2 md:gap-3">
          <LanguageSwitcher />

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle min-h-11 min-w-11 border border-[var(--line-strong)] bg-[var(--surface)] px-3 text-sm font-medium md:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? a11y.closeMenu : a11y.openMenu}</span>
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>

          <a
            href={site.resumeUrl}
            className="btn-secondary hidden !min-h-11 !px-4 !text-sm md:inline-flex"
            download
          >
            {nav.resume}
          </a>
        </div>
      </div>

      <nav
        className="hidden items-center justify-center gap-6 border-t border-[var(--line)] px-4 py-3 text-sm text-[var(--ink-muted)] md:flex"
        aria-label={a11y.primaryNav}
      >
        {navHrefs.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-[var(--ink)]"
          >
            {nav[link.key]}
          </a>
        ))}
      </nav>

      {menuOpen ? (
        <nav
          ref={mobileNavRef}
          id={menuId}
          className="border-t border-[var(--line)] bg-[var(--surface)] px-4 py-3 md:hidden"
          aria-label={a11y.mobileNav}
        >
          <ul className="grid gap-1">
            {navHrefs.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex min-h-11 items-center text-sm text-[var(--ink)]"
                  onClick={() => closeMenu()}
                >
                  {nav[link.key]}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.resumeUrl}
                className="flex min-h-11 items-center text-sm font-medium text-[var(--brand)]"
                download
                onClick={() => closeMenu()}
              >
                {nav.resume}
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}