import React, { useEffect } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from '../data/portfolioData';
import { ProjectSchematicVisual } from './ProjectSchematics';
import { Reveal } from './Reveal';

export type WorkFilter = 'all' | 'backend' | 'security';

interface WorkShowcaseProps {
  activeFilter: WorkFilter;
  onFilterChange: (filter: WorkFilter) => void;
  selectedProject: PortfolioProject | null;
  onSelectProject: (project: PortfolioProject | null) => void;
}

const FILTER_OPTIONS: { id: WorkFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'backend', label: 'Backend Systems' },
  { id: 'security', label: 'Security & Smart Contracts' },
];

export function WorkShowcase({
  activeFilter,
  onFilterChange,
  selectedProject,
  onSelectProject,
}: WorkShowcaseProps) {
  const visibleProjects =
    activeFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelectProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, onSelectProject]);

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl border-t border-zinc-200 px-6 py-20 lg:px-8 lg:py-24 dark:border-zinc-800/80"
    >
      {/* Section Header + Functional Segmented Filter Controls */}
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
            01. Selected Work &amp; Security Research
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-zinc-950 lg:text-4xl dark:text-zinc-50">
            Systems engineered for reliability and audited for edge cases.
          </h2>
        </div>

        {/* Functional interactive filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="inline-flex w-fit items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-[#101015]"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(option.id)}
                className={`relative h-9 shrink-0 rounded-lg px-3.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-amber-500 ${
                  isActive
                    ? 'text-zinc-950 dark:text-zinc-950'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-work-filter"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs dark:bg-amber-500"
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Dynamic Bento Showcase Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {visibleProjects.map((project, idx) => {
          const colSpanClass =
            activeFilter === 'all'
              ? project.featured
                ? 'lg:col-span-7'
                : 'lg:col-span-5'
              : 'lg:col-span-6';

          return (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/45 lg:p-7 dark:border-zinc-800/90 dark:bg-[#0E0E13] dark:hover:border-amber-500/45 ${colSpanClass}`}
            >
              <div>
                {/* Clean unboxed metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-amber-700 dark:text-amber-400">
                      {project.index}.
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{project.categoryLabel}</span>
                  </div>
                  <span className="tabular-nums text-zinc-700 dark:text-zinc-300">
                    {project.metric}
                  </span>
                </div>

                {/* Bespoke Dual-Theme Architecture Schematic */}
                <div className="mt-5">
                  <ProjectSchematicVisual projectId={project.id} />
                </div>

                {/* Title & Editorial Summary */}
                <h3 className="font-display mt-6 text-xl font-semibold tracking-tight text-zinc-950 lg:text-2xl dark:text-zinc-50">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.summary}
                </p>

                {/* Unboxed tech stack text separated by middots */}
                <p className="mt-5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {project.stack.join(' · ')}
                </p>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-zinc-950 px-4 text-xs font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-amber-500 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-amber-400"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect Architecture</span>
                </button>

                <a
                  href={project.primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 text-xs font-semibold whitespace-nowrap text-zinc-700 transition-colors hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-amber-500 dark:text-zinc-300 dark:hover:text-amber-400"
                >
                  <span>{project.primaryLinkLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Fullscreen Architecture Detail Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => onSelectProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-zinc-800 dark:bg-[#0D0D12]"
            >
              {/* Modal Top Bar */}
              <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-amber-700 dark:text-amber-400">
                      {selectedProject.index}.
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{selectedProject.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.metric}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Visual + Architecture Pipeline Summary */}
              <div className="mt-6">
                <ProjectSchematicVisual projectId={selectedProject.id} />

                <div className="mt-5 grid grid-cols-2 gap-3 border-b border-zinc-200 pb-6 sm:grid-cols-4 dark:border-zinc-800">
                  {selectedProject.architectureLayers.map((layer, index) => (
                    <div key={layer} className="space-y-1">
                      <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                        {selectedProject.index}.{index + 1}
                      </span>
                      <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                        {layer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Breakdown */}
              <div className="mt-6 space-y-6">
                {selectedProject.details.map((section) => (
                  <div
                    key={section.heading}
                    className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-6"
                  >
                    <h4 className="font-display text-sm font-semibold text-zinc-950 sm:col-span-4 dark:text-zinc-100">
                      {section.heading}
                    </h4>
                    <p className="text-sm leading-relaxed text-zinc-600 sm:col-span-8 dark:text-zinc-400">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Modal Links Footer */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {selectedProject.stack.join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.extraLinks?.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 text-xs font-medium whitespace-nowrap text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}

                  <a
                    href={selectedProject.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-amber-600 px-4 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-amber-700 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
                  >
                    <span>{selectedProject.primaryLinkLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
