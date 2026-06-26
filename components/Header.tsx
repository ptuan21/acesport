"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/content";
import { LanguageToggle } from "./LanguageToggle";

const NAV = [
  { href: "/", label: ui.nav.home },
  { href: "/gioi-thieu", label: ui.nav.about },
  { href: "/tin-tuc", label: ui.nav.news },
  { href: "/lich-thi-dau", label: ui.nav.schedule },
  { href: "/thu-vien-anh", label: ui.nav.gallery },
  { href: "/vinh-danh", label: ui.nav.honors },
] as const;

export function Header() {
  const { t, lang } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-4 sm:px-6 lg:px-12">
        {/* Brand: solid emerald tile with an "A" monogram + wordmark (no icon). */}
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 font-display text-lg font-extrabold text-white">
            A
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-zinc-900">
              {t(ui.brand)}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-brand-700">
              {t(ui.tagline)}
            </span>
          </span>
        </Link>

        {/* Desktop nav: single line at lg. */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  active ? "text-brand-700" : "text-zinc-600 hover:text-brand-700"
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}
          <LanguageToggle />
        </nav>

        {/* Mobile controls. */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-semibold text-zinc-700 transition-colors active:scale-[0.97]"
          >
            {open ? (lang === "vi" ? "Đóng" : "Close") : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile dropdown panel. */}
      {open && (
        <nav className="border-t border-zinc-200 bg-zinc-50 lg:hidden">
          <ul className="mx-auto flex max-w-[1800px] flex-col px-4 py-2 sm:px-6">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-2 py-3 text-base font-semibold transition-colors hover:bg-zinc-100 ${
                    isActive(item.href) ? "text-brand-700" : "text-zinc-700 hover:text-brand-700"
                  }`}
                >
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
