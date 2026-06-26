"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/content";
import { LanguageToggle } from "./LanguageToggle";

const NAV = [
  { href: "/gioi-thieu", label: ui.nav.about },
  { href: "/tin-tuc", label: ui.nav.news },
  { href: "/lich-thi-dau", label: ui.nav.schedule },
  { href: "/thu-vien-anh", label: ui.nav.gallery },
  { href: "/vinh-danh", label: ui.nav.honors },
] as const;

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-zinc-900 text-zinc-400">
      <div className="mx-auto max-w-[1800px] px-4 py-14 sm:px-6 lg:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 font-display text-lg font-extrabold text-white">
                A
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-extrabold tracking-tight text-white">
                  {t(ui.brand)}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-brand-400">
                  {t(ui.tagline)}
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed">{t(ui.footer.blurb)}</p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <nav>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">
                {t(ui.nav.home)}
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-zinc-300 transition-colors hover:text-brand-400"
                    >
                      {t(item.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">
                {t(ui.footer.lang_label)}
              </h2>
              <div className="mt-4">
                <LanguageToggle tone="dark" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-800 pt-6">
          <p className="text-xs text-zinc-500">{t(ui.footer.rights)}</p>
        </div>
      </div>
    </footer>
  );
}
