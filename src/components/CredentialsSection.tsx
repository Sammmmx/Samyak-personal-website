import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="mx-auto max-w-6xl border-t border-zinc-200 px-6 py-20 lg:px-8 lg:py-24 dark:border-zinc-800/80"
    >
      <Reveal>
        <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
          04. Education &amp; Certifications
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-zinc-950 lg:text-4xl dark:text-zinc-50">
          Academic path and verifiable credentials.
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Education Column */}
        <Reveal className="lg:col-span-5">
          <h3 className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Education
          </h3>
          <div className="mt-4 divide-y divide-zinc-200 border-t border-zinc-200 dark:divide-zinc-800/80 dark:border-zinc-800/80">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                    {edu.degree}
                  </p>
                  <span className="font-mono text-xs text-amber-700 tabular-nums dark:text-amber-400">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {edu.institution}
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {edu.note}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Verified Certifications Column */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <h3 className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Verified Certifications
          </h3>
          <div className="mt-4 divide-y divide-zinc-200 border-t border-zinc-200 dark:divide-zinc-800/80 dark:border-zinc-800/80">
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.title}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-amber-500 dark:hover:text-amber-400"
              >
                <div>
                  <p className="font-display text-base font-semibold text-zinc-950 transition-colors group-hover:text-amber-700 dark:text-zinc-100 dark:group-hover:text-amber-400">
                    {cert.title}
                  </p>
                  <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {cert.issuer}
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs whitespace-nowrap text-zinc-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-amber-700 dark:text-zinc-400 dark:group-hover:text-amber-400">
                  <span className="hidden sm:inline">{cert.credentialLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
