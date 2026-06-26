"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/language";
import { ui, newsItems } from "@/lib/content";
import { Reveal } from "./Reveal";

function img(seed: string, w: number, h: number) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

export function News() {
  const { t } = useLanguage();
  const featured = newsItems.find((n) => n.featured) ?? newsItems[0];
  const rest = newsItems.filter((n) => n.id !== featured.id);

  return (
    <section id="news" className="bg-zinc-50 py-20 sm:py-28">
      <div className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-12">
        <Reveal>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
            {t(ui.news.title)}
          </h1>
          <p className="mt-4 max-w-[60ch] text-base text-zinc-600">{t(ui.news.intro)}</p>
        </Reveal>

        {/* Featured article */}
        <Reveal className="mt-12">
          <article className="group grid overflow-hidden rounded-2xl border border-zinc-200 bg-white lg:grid-cols-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:min-h-[22rem]">
              <Image
                src={img(featured.seed, 1100, 700)}
                alt={t(featured.title)}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <div className="flex items-center gap-3 text-xs font-semibold">
                <span className="rounded-full bg-brand-100 px-3 py-1 text-brand-700">
                  {t(featured.category)}
                </span>
                <span className="text-zinc-400">{t(featured.date)}</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold leading-snug tracking-tight text-zinc-900 md:text-3xl">
                {t(featured.title)}
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-zinc-600">
                {t(featured.excerpt)}
              </p>
              <span className="mt-6 text-sm font-semibold text-brand-700">{t(ui.news.read)}</span>
            </div>
          </article>
        </Reveal>

        {/* Remaining articles */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={img(item.seed, 600, 375)}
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
                  <h2 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-zinc-900">
                    {t(item.title)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{t(item.excerpt)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
