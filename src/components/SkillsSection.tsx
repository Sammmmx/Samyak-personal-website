import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl border-t border-zinc-200 px-6 py-20 lg:px-8 lg:py-24 dark:border-zinc-800/80"
    >
      <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
            02. Technical Skills
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-zinc-950 lg:text-4xl dark:text-zinc-50">
            Backend depth paired with security and testing rigor.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Core focus on Go and Python services, PostgreSQL data integrity,
            automated CI test suites, and smart contract static analysis.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal
                key={group.category}
                delay={idx * 0.04}
                className="border-t border-zinc-200 pt-4 dark:border-zinc-800/90"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                    {group.category}
                  </h3>
                  <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                  {group.items.join(' · ')}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
