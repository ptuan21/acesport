"use client";

import { useLanguage } from "@/lib/language";
import { ui } from "@/lib/content";
import { Reveal } from "./Reveal";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1800px] gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <Reveal>
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-zinc-900 md:text-4xl">
            {t(ui.about.title)}
          </h1>
          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-zinc-600 md:text-lg">
            {t(ui.about.body)}
          </p>
          <div className="mt-8 h-1 w-16 rounded-full bg-brand-600" />
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="grid grid-cols-2 gap-4">
            {ui.about.stats.map((stat, i) => {
              // Accent the first tile so the grid is not flat white-on-white.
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
                  <dt
                    className={`mt-2 text-sm font-medium ${
                      accented ? "text-brand-50" : "text-zinc-500"
                    }`}
                  >
                    {t(stat.label)}
                  </dt>
                </div>
              );
            })}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
