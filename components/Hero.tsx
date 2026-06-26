"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/content";

export function Hero() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden">
      {/* Hero photography. Replace seed with a real company sports photo. */}
      <Image
        src="https://picsum.photos/seed/acesport-hero-team/1920/1280"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Solid dark overlay for text contrast (no gradient). */}
      <div className="absolute inset-0 bg-zinc-950/65" />

      <div className="relative mx-auto flex min-h-[88vh] max-w-[1800px] flex-col justify-center px-4 pb-16 pt-24 sm:px-6 lg:px-12">
        <div className="max-w-2xl">
          <motion.p
            {...fade(0)}
            className="inline-block rounded-full border border-brand-400 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-100"
          >
            {t(ui.hero.eyebrow)}
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl"
          >
            {t(ui.hero.headline_lead)}
            <br />
            <span className="text-brand-400">{t(ui.hero.headline_accent)}</span>
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-200 md:text-lg"
          >
            {t(ui.hero.sub)}
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/lich-thi-dau"
              className="rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 active:scale-[0.98]"
            >
              {t(ui.hero.cta_primary)}
            </Link>
            <Link
              href="/gioi-thieu"
              className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 active:scale-[0.98]"
            >
              {t(ui.hero.cta_secondary)}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
