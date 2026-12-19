# Samyak Narnaware — Software Engineer Portfolio

Personal portfolio website for **Samyak Narnaware**, showcasing backend engineering projects in Go and Python, smart contract security research, technical skills, education and verified certifications, and 5+ years of volunteer QA leadership.

**Live Website:** [https://samyak-s-website-six.vercel.app/](https://samyak-s-website-six.vercel.app/)

---

## Features

- **Dark Mode Default with Light Toggle** — High-contrast obsidian and warm amber palette with a persistent light/dark theme switcher (`localStorage`) and flash-free theme initialization.
- **Filterable Work & Security Showcase** — Bento grid supporting category filtering (**All Work**, **Backend Systems**, **Security & Smart Contracts**) with custom dual-theme architectural schematics.
- **Interactive Architecture Modals** — Inspect layered system designs, testing strategies, and direct GitHub links for each project with keyboard (`Esc`) and backdrop dismissal.
- **Technical Skills Matrix** — Categorized overview covering Go, Python & OOP, PostgreSQL, Security, Testing & DevOps, and AI engineering workflows.
- **Volunteer Leadership Spotlight** — Highlights 5+ years volunteering at **CTStudios** (*The Mimic* on Roblox, 1.2B+ visits), progressing from QA Tester to QA Lead helping oversee a 30+ member QA team alongside 3 fellow QA Leads.
- **Education & Verified Credentials** — Direct verification links for Coursera, Google Credly, and Udemy certifications alongside academic milestones.
- **Direct Contact & Resume PDF** — One-click clipboard copy for email with live feedback, `mailto:` action, GitHub/LinkedIn links, and built-in PDF resume download.
- **Smooth Accessible Motion** — Compositor-only scroll reveals and layout transitions that respect `prefers-reduced-motion`.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Motion](https://motion.dev/) (`motion/react`)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Typography:** Bricolage Grotesque, Plus Jakarta Sans, JetBrains Mono
- **Hosting:** [Vercel](https://vercel.com/) (static SPA deployment)

---

## Project Structure

```text
├── public/
│   └── assets/                   # Static assets including downloadable resume PDF
├── src/
│   ├── components/
│   │   ├── Navbar.tsx            # Sticky 3-zone header & responsive mobile menu
│   │   ├── HeroSection.tsx       # Split hero, headline, CTAs & proof metrics
│   │   ├── WorkShowcase.tsx      # Filterable project Bento grid & detail modal
│   │   ├── ProjectSchematics.tsx # Dual-theme SVG architecture visuals
│   │   ├── SkillsSection.tsx     # Categorized technical skills matrix
│   │   ├── VolunteerSection.tsx  # CTStudios QA Lead & QA Tester timeline
│   │   ├── CredentialsSection.tsx# Education & verified certification links
│   │   ├── ContactSection.tsx    # Copy-email button, mailto & social links
│   │   ├── ThemeToggle.tsx       # Floating dark/light mode switcher
│   │   ├── Footer.tsx            # Copyright, theme toggle & back-to-top link
│   │   └── Reveal.tsx            # Reusable scroll-reveal animation wrapper
│   ├── data/
│   │   └── portfolioData.ts      # Centralized content for projects, skills & bio
│   ├── App.tsx                   # Root layout & theme/filter state
│   ├── index.css                 # Tailwind v4 setup, fonts & theme rules
│   └── main.tsx                  # Application entry point
├── index.html                    # Metadata, fonts & flash-free dark mode script
├── vercel.json                   # Vercel static build & SPA rewrite config
└── package.json
```

---

## Getting Started Locally

### Prerequisites

- Node.js 18+ and npm

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/Sammmmx/your-repo-name.git
cd your-repo-name

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Production Build & Type Check

```bash
# Type-check with TypeScript
npm run lint

# Build static production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Updating Content

All portfolio copy, projects, links, skills, certifications, and volunteer highlights live in one file:

- Edit **`src/data/portfolioData.ts`** to add new repositories, update metrics, or revise bio text.
- Replace the PDF inside **`public/assets/`** and update `PROFILE.resumeUrl` in `src/data/portfolioData.ts` whenever you update your resume.

---

## Deployment

This project builds to a pure static bundle with zero server dependencies or environment variables required.

- **Vercel:** Configured via `vercel.json` (`npm run build` → `dist`). Pushing to the connected GitHub branch automatically triggers a fresh deployment.
- **Other Static Hosts:** Works identically on Cloudflare Pages, Netlify, or GitHub Pages using `npm run build` and publishing `dist/`.

---

## Connect

- **Live Portfolio:** [samyak-s-website-six.vercel.app](https://samyak-s-website-six.vercel.app/)
- **GitHub:** [github.com/Sammmmx](https://github.com/Sammmmx)
- **LinkedIn:** [linkedin.com/in/samyak-narnaware](https://www.linkedin.com/in/samyak-narnaware)
- **Email:** sammynarnaware@gmail.com
