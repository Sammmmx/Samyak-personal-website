import React from 'react';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, PROOF_METRICS } from '../data/portfolioData';
import { HeroSystemsBlueprint } from './ProjectSchematics';

export function HeroSection() {
  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:px-8 lg:pt-20 lg:pb-24"
    >
      {/* Split-Screen Editorial Hero */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Typographic Hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between lg:col-span-7"
        >
          <div>
            {/* Quiet unboxed metadata line (zero pills, zero decorative dots) */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span className="text-amber-700 dark:text-amber-400">
                {PROFILE.role}
              </span>
              <span aria-hidden="true">/</span>
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">/</span>
              <span>Go · Python · Smart Contract Security</span>
            </div>

            <h1 className="font-display mt-5 text-[clamp(2.75rem,5.4vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.03em] text-zinc-950 dark:text-zinc-50">
              {PROFILE.name}
              <span className="text-amber-600 dark:text-amber-400">.</span>
            </h1>

            <p className="font-display mt-5 max-w-xl text-xl leading-[1.3] font-medium tracking-tight text-zinc-800 sm:text-2xl dark:text-zinc-200">
              {PROFILE.headline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-[1.7] text-zinc-600 dark:text-zinc-400">
              {PROFILE.subheadline}
            </p>
          </div>

          {/* Primary Actions & Direct Profile Links */}
          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-amber-600 px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 text-sm font-medium whitespace-nowrap text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-zinc-800 dark:bg-[#111116] dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-[#16161D]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="flex items-center gap-5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-zinc-950 dark:hover:text-amber-400"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                /
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-zinc-950 dark:hover:text-amber-400"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Matching Height Architectural Blueprint Visual */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <HeroSystemsBlueprint />
        </motion.div>
      </div>

      {/* Full-Width Quantitative Proof Strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-zinc-200 pt-8 lg:grid-cols-4 dark:border-zinc-800/80"
      >
        {PROOF_METRICS.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums lg:text-3xl dark:text-zinc-50">
              {item.value}
            </p>
            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
              {item.label}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {item.context}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
