import React from 'react';
import { VOLUNTEER_EXPERIENCE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function VolunteerSection() {
  const v = VOLUNTEER_EXPERIENCE;

  return (
    <section
      id="volunteer"
      className="mx-auto max-w-6xl border-t border-zinc-200 px-6 py-20 lg:px-8 lg:py-24 dark:border-zinc-800/80"
    >
      {/* Editorial Section Intro */}
      <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
            03. Volunteer Leadership
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-zinc-950 lg:text-4xl dark:text-zinc-50">
            {v.organization} — {v.product}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 lg:text-base dark:text-zinc-400">
            {v.summary}
          </p>
        </div>

        <div className="shrink-0 space-y-1 font-mono text-xs text-zinc-500 lg:text-right dark:text-zinc-400">
          <p className="text-xl font-semibold text-zinc-950 tabular-nums dark:text-amber-400">
            {v.scaleMetric}
          </p>
          <p>
            {v.platform} · {v.totalTenure}
          </p>
        </div>
      </Reveal>

      {/* Two-Phase Role Progression */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {v.phases.map((phase, idx) => (
          <Reveal
            key={phase.role}
            delay={idx * 0.08}
            className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 lg:p-8 dark:border-zinc-800/90 dark:bg-[#0E0E13]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="text-amber-700 tabular-nums dark:text-amber-400">
                  {phase.duration}
                </span>
                <span className="text-zinc-500 dark:text-zinc-400">
                  Manual Product QA
                </span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {phase.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                {phase.scope}
              </p>

              <ul className="mt-6 space-y-3.5 border-t border-zinc-200/80 pt-6 text-sm leading-relaxed text-zinc-700 dark:border-zinc-800/80 dark:text-zinc-300">
                {phase.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="font-mono text-amber-700 dark:text-amber-400"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Transferable Engineering Signals Strip */}
      <Reveal
        delay={0.12}
        className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-8 md:grid-cols-3 dark:border-zinc-800/80"
      >
        {v.transferableSignals.map((signal) => (
          <div key={signal.title} className="space-y-1.5">
            <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
              {signal.title}
            </h4>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {signal.detail}
            </p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
