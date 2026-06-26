"use client";

import { useLanguage } from "@/lib/language";
import { ui, events, standings } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Schedule() {
  const { t } = useLanguage();

  return (
    <section id="schedule" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-12">
        <Reveal>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
            {t(ui.schedule.title)}
          </h1>
          <p className="mt-4 max-w-[60ch] text-base text-zinc-600">{t(ui.schedule.intro)}</p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Upcoming events */}
          <Reveal className="lg:col-span-7">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.12em] text-brand-700">
              {t(ui.schedule.upcoming)}
            </h3>
            <ul className="flex flex-col gap-3">
              {events.map((ev) => (
                <li
                  key={ev.id}
                  className="flex items-stretch gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 transition-colors hover:border-brand-300 sm:p-5"
                >
                  <div className="flex w-16 flex-none flex-col items-center justify-center rounded-xl bg-brand-600 py-2 text-white">
                    <span className="font-display text-2xl font-extrabold leading-none">{ev.day}</span>
                    <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-brand-50">
                      {t(ev.month)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                      {t(ev.sport)}
                    </span>
                    <h4 className="mt-1.5 font-display text-base font-bold leading-snug tracking-tight text-zinc-900 sm:text-lg">
                      {t(ev.title)}
                    </h4>
                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-500">
                      <span className="font-semibold text-brand-700">{ev.time}</span>
                      <span className="text-zinc-300">·</span>
                      <span>{t(ev.place)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Standings */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.12em] text-brand-700">
              {t(ui.schedule.standings_title)}
            </h3>
            <div className="overflow-hidden rounded-2xl border border-zinc-200">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-zinc-900 text-xs font-semibold uppercase tracking-wide text-zinc-300">
                    <th className="px-4 py-3 font-semibold">#</th>
                    <th className="px-2 py-3 font-semibold">{t(ui.schedule.col_team)}</th>
                    <th className="px-3 py-3 text-center font-semibold">{t(ui.schedule.col_played)}</th>
                    <th className="px-4 py-3 text-center font-semibold">{t(ui.schedule.col_points)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {standings.map((row, i) => {
                    const leader = i === 0;
                    return (
                      <tr key={row.team.en} className={leader ? "bg-brand-50" : "bg-white"}>
                        <td className="px-4 py-3">
                          <span
                            className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                              leader ? "bg-brand-600 text-white" : "bg-zinc-100 text-zinc-500"
                            }`}
                          >
                            {i + 1}
                          </span>
                        </td>
                        <td className="px-2 py-3 text-sm font-semibold text-zinc-900">{t(row.team)}</td>
                        <td className="px-3 py-3 text-center text-sm text-zinc-500">{row.played}</td>
                        <td className="px-4 py-3 text-center font-display text-base font-extrabold text-zinc-900">
                          {row.points}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
