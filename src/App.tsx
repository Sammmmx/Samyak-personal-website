import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import { ThemeToggle, type ThemeMode } from './components/ThemeToggle';
import { VolunteerSection } from './components/VolunteerSection';
import { WorkShowcase, type WorkFilter } from './components/WorkShowcase';
import type { PortfolioProject } from './data/portfolioData';

const THEME_STORAGE_KEY = 'samyak-portfolio-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Fallback to dark mode default
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [workFilter, setWorkFilter] = useState<WorkFilter>('all');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F8FA] text-[#09090B] transition-colors duration-200 dark:bg-[#070709] dark:text-[#F4F4F5]">
        <Navbar onSelectWorkFilter={setWorkFilter} />

        <main>
          <HeroSection />
          <WorkShowcase
            activeFilter={workFilter}
            onFilterChange={setWorkFilter}
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <SkillsSection />
          <VolunteerSection />
          <CredentialsSection />
          <ContactSection />
        </main>

        <Footer theme={theme} onToggleTheme={handleToggleTheme} />
        <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
      </div>
    </MotionConfig>
  );
}
