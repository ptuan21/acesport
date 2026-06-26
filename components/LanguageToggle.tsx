"use client";

import { useLanguage } from "@/lib/language";
import type { Lang } from "@/lib/content";

const OPTIONS: { value: Lang; label: string }[] = [
  { value: "vi", label: "VI" },
  { value: "en", label: "EN" },
];

export function LanguageToggle({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { lang, setLang } = useLanguage();

  const track =
    tone === "dark"
      ? "border-white/25 bg-white/10"
      : "border-zinc-200 bg-zinc-100";

  return (
    <div
      role="group"
      aria-label="Language / Ngôn ngữ"
      className={`inline-flex items-center rounded-full border p-0.5 ${track}`}
    >
      {OPTIONS.map((opt) => {
        const active = lang === opt.value;
        const activeCls = "bg-brand-600 text-white shadow-sm";
        const idleCls =
          tone === "dark"
            ? "text-white/70 hover:text-white"
            : "text-zinc-500 hover:text-zinc-900";
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setLang(opt.value)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors ${
              active ? activeCls : idleCls
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
