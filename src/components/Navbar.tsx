import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import type { WorkFilter } from './WorkShowcase';

interface NavbarProps {
  onSelectWorkFilter: (filter: WorkFilter) => void;
}

export function Navbar({ onSelectWorkFilter }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId: string, filter?: WorkFilter) => {
    setMobileOpen(false);
    if (filter) {
      onSelectWorkFilter(filter);
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#F8F8FA]/85 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800/80 dark:bg-[#070709]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-zinc-950 transition-colors hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 dark:text-zinc-50 dark:hover:text-amber-400"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex dark:text-zinc-400"
        >
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('work', 'all');
            }}
            className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 dark:hover:text-zinc-50"
          >
            Work
          </a>
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('work', 'security');
            }}
            className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 dark:hover:text-zinc-50"
          >
            Security
          </a>
          <a
            href="#skills"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('skills');
            }}
            className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 dark:hover:text-zinc-50"
          >
            Skills
          </a>
          <a
            href="#volunteer"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('volunteer');
            }}
            className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 dark:hover:text-zinc-50"
          >
            Volunteer
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 dark:hover:text-zinc-50"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-zinc-950 px-4 text-xs font-semibold whitespace-nowrap text-zinc-50 transition-colors duration-150 hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-amber-500 md:hidden dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="border-t border-zinc-200 bg-[#F8F8FA] px-6 py-4 md:hidden dark:border-zinc-800 dark:bg-[#0B0B0F]"
          >
            <div className="flex flex-col gap-1">
              {[
                { label: 'Work', id: 'work', filter: 'all' as WorkFilter },
                {
                  label: 'Security',
                  id: 'work',
                  filter: 'security' as WorkFilter,
                },
                { label: 'Skills', id: 'skills' },
                { label: 'Volunteer', id: 'volunteer' },
                { label: 'Contact', id: 'contact' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id, item.filter);
                  }}
                  className="flex h-11 items-center rounded-lg px-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-50"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
