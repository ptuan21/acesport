"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/language";
import { ui, honors } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Honors() {
  const { t } = useLanguage();

  return (
    <section id="honors" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-12">
        <Reveal>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
            {t(ui.honors.title)}
          </h1>
          <p className="mt-4 max-w-[60ch] text-base text-zinc-600">{t(ui.honors.intro)}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {honors.map((person, i) => (
            <Reveal key={person.id} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={`https://picsum.photos/seed/${person.seed}/600/750`}
                    alt={t(person.name)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                    {t(person.team)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold tracking-tight text-zinc-900">
                    {t(person.name)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {t(person.achievement)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
