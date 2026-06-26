"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/language";
import { ui, newsItems } from "@/lib/content";
import { Reveal } from "./Reveal";

export function HomeContent() {
  const { t } = useLanguage();
  const latest = newsItems.slice(0, 3);

  return (
    <>
      {/* Stats band + short intro, with a link to the full About page. */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-12">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-zinc-900 md:text-4xl">
              {t(ui.about.title)}
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-zinc-600 md:text-lg">
              {t(ui.about.body)}
            </p>
            <Link
              href="/gioi-thieu"
              className="mt-6 inline-block text-sm font-semibold text-brand-700 hover:text-brand-900"
            >
              {t(ui.hero.cta_secondary)}
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
              {ui.about.stats.map((stat, i) => {
                const accented = i === 0;
                return (
                  <div
                    key={stat.value}
                    className={`rounded-2xl border p-6 ${
                      accented
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-zinc-200 bg-zinc-50 text-zinc-900"
                    }`}
                  >
                    <dd className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                      {stat.value}
                    </dd>
                    <dt className={`mt-2 text-sm font-medium ${accented ? "text-brand-50" : "text-zinc-500"}`}>
                      {t(stat.label)}
                    </dt>
                  </div>
                );
              })}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Explore: navigation cards to the main pages. */}
      <section className="bg-zinc-50 py-20 sm:py-24">
        <div className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-12">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
              {t(ui.home.explore_title)}
            </h2>
            <p className="mt-4 max-w-[60ch] text-base text-zinc-600">{t(ui.home.explore_intro)}</p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ui.home.cards.map((card, i) => (
              <Reveal key={card.href} delay={i * 0.06}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors hover:border-brand-400"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={`https://picsum.photos/seed/${card.seed}/600/375`}
                      alt={t(card.title)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold tracking-tight text-zinc-900">
                      {t(card.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">{t(card.desc)}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Latest news teaser. */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-12">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
              {t(ui.home.latest_title)}
            </h2>
            <Link
              href="/tin-tuc"
              className="text-sm font-semibold text-brand-700 hover:text-brand-900"
            >
              {t(ui.home.latest_cta)}
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.06}>
                <Link
                  href="/tin-tuc"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={`https://picsum.photos/seed/${item.seed}/600/375`}
                      alt={t(item.title)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold">
                      <span className="text-brand-700">{t(item.category)}</span>
                      <span className="text-zinc-300">/</span>
                      <span className="text-zinc-400">{t(item.date)}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-zinc-900">
                      {t(item.title)}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
