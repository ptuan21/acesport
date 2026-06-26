"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/language";
import { ui, galleryImages } from "@/lib/content";
import { Reveal } from "./Reveal";

// Explicit bento spans: exactly 5 cells, no empty tiles.
// Desktop (4 cols): A is a 2x2 anchor, B/C stack beside it, D+E share the last row.
const SPANS = [
  "col-span-2 row-span-2", // A — tall anchor
  "col-span-1 md:col-span-2", // B
  "col-span-1 md:col-span-2", // C
  "col-span-2 md:col-span-3", // D — wide
  "col-span-2 md:col-span-1", // E
];

export function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="bg-zinc-50 py-20 sm:py-28">
      <div className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-12">
        <Reveal>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
            {t(ui.gallery.title)}
          </h1>
          <p className="mt-4 max-w-[60ch] text-base text-zinc-600">{t(ui.gallery.intro)}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] sm:gap-4 md:grid-cols-4">
            {galleryImages.map((image, i) => (
              <div
                key={image.seed}
                className={`group relative overflow-hidden rounded-2xl bg-zinc-200 ${SPANS[i]}`}
              >
                <Image
                  src={`https://picsum.photos/seed/${image.seed}/900/900`}
                  alt={t(image.alt)}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
