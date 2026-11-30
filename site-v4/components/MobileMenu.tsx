"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/copy";

interface Item {
  key: string;
  href: string;
  label: string;
  current: "page" | "location" | undefined;
}

/**
 * Full-screen menu for mobile/tablet. Escape closes, focus moves into the
 * panel and is trapped while open, then returns to the toggle.
 */
export function MobileMenu({
  locale,
  items,
  labels,
  offices,
  contact,
  languageSwitch,
}: {
  locale: Locale;
  items: Item[];
  labels: { menu: string; close: string };
  offices: { name: string; address: string }[];
  contact: { email: string; phone: string; phoneHref: string };
  languageSwitch?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={labels.menu}
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center gap-3 px-2 text-ivory"
      >
        <span className="label hidden sm:inline">{labels.menu}</span>
        <span aria-hidden="true" className="flex w-6 flex-col items-end gap-[6px]">
          <span className="h-px w-6 bg-current" />
          <span className="h-px w-4 bg-gold" />
        </span>
      </button>

      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={labels.menu}
        hidden={!open}
        className="fixed inset-x-0 top-0 z-50 h-dvh overflow-y-auto overscroll-contain bg-ink text-ivory"
      >
        <div className="container-site flex h-[76px] items-center justify-between border-b border-line-dark">
          <div>{languageSwitch}</div>
          <button type="button" onClick={close} className="label -mr-2 inline-flex min-h-11 items-center gap-3 px-2">
            {labels.close}
            <span aria-hidden="true" className="relative block h-5 w-5">
              <span className="absolute left-0 top-1/2 h-px w-5 rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-5 -rotate-45 bg-current" />
            </span>
          </button>
        </div>
        <nav aria-label={locale === "en" ? "Main" : "Điều hướng chính"} className="container-site py-10">
          <ul>
            {items.map((item, i) => (
              <li key={item.key} className="border-b border-line-dark">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={item.current}
                  className={`flex min-h-16 items-baseline gap-5 py-4 font-display text-lg uppercase tracking-[0.02em] ${
                    item.current ? "text-gold" : "text-ivory"
                  }`}
                >
                  <span className="label text-ivory-muted">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 space-y-2 text-sm">
            {offices.map(({ name, address }) => (
              <p key={name} className="text-ivory-muted"><span className="text-gold">{name}</span><br />{address}</p>
            ))}
            <a href={contact.phoneHref} className="inline-block pt-2 font-display text-3xl text-ivory">
              {contact.phone}
            </a>
            <br />
            <a href={`mailto:${contact.email}`} className="link-quiet text-ivory">
              {contact.email}
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
