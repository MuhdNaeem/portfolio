# Muhammad Naeem — Portfolio

Personal portfolio website for **Muhammad Naeem**, Backend & AI Engineer based in Lahore, Pakistan.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**, structured for static rendering and zero-configuration deployment on **Vercel**.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, static prerendering)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with light/dark design tokens
- **Icons:** `lucide-react`
- **Deployment Target:** Vercel

---

## Project Structure

```text
.
├── src/
│   ├── app/
│   │   ├── globals.css          # Theme tokens, typography, accessibility & motion rules
│   │   ├── icon.svg             # Custom MN monogram favicon
│   │   ├── layout.tsx           # Root layout, fonts, metadata, Navbar & Footer
│   │   ├── opengraph-image.tsx  # Generated Open Graph preview image
│   │   ├── page.tsx             # Single-page portfolio composition
│   │   ├── robots.ts            # Robots.txt metadata route
│   │   └── sitemap.ts           # Sitemap.xml metadata route
│   ├── components/
│   │   ├── layout/              # Navbar (desktop + mobile drawer), Footer
│   │   ├── sections/            # Hero, About, Experience, Projects, Skills, Education, Achievements, Contact
│   │   ├── theme/               # Pre-paint ThemeScript & accessible ThemeToggle
│   │   └── ui/                  # Container, SectionHeading, Card, Tag, ButtonLink, CopyEmailButton, ExperienceItem, ProjectCard, SocialLinks
│   ├── data/                    # Centralized typed content files
│   │   ├── education.ts         # Education & ICPC achievement
│   │   ├── experience.ts        # Work experience entries
│   │   ├── personal.ts          # Identity, summary, about copy, contact settings
│   │   ├── projects.ts          # Published projects array (FleetLogix & Smart V-Mail)
│   │   └── skills.ts            # Categorized technical skills
│   ├── lib/
│   │   ├── site.ts              # Canonical URL resolver, navigation & social links
│   │   └── utils.ts             # Lightweight class name helper
│   └── types/
│       └── portfolio.ts         # TypeScript content models
├── .env.example                 # Optional canonical site URL configuration
├── next.config.ts
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node 24)
- npm 10+

### Local Installation & Development

All dependencies install locally inside `./node_modules` (no global packages required):

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks & Production Build

```bash
npm run typecheck   # TypeScript strict check (tsc --noEmit)
npm run lint        # ESLint (Next.js core-web-vitals + TypeScript rules)
npm run build       # Optimized static production build
npm run start       # Serve the production build locally
```

---

## Managing Portfolio Content

Personal content is decoupled from UI components inside `src/data/`:

- **Profile & Contact ([src/data/personal.ts](src/data/personal.ts)):** Update summary, bio paragraphs, email, LinkedIn, GitHub, or toggle `showPhonePublicly` (set to `false` by default).
- **Work Experience ([src/data/experience.ts](src/data/experience.ts)):** Add or edit role objects in the `EXPERIENCE` array.
- **Projects ([src/data/projects.ts](src/data/projects.ts)):** Append a new `Project` object to `PROJECTS`. The Projects section automatically switches from a single-project showcase to a responsive multi-project grid without modifying `ProjectCard` or `Projects`. Optional `liveUrl`, `repositoryUrl`, and `image` fields are omitted cleanly when not set.
- **Skills ([src/data/skills.ts](src/data/skills.ts)):** Edit grouped categories in `SKILL_GROUPS`.
- **Education & Achievements ([src/data/education.ts](src/data/education.ts)):** Update `EDUCATION` and `ACHIEVEMENTS`.
- **Resume PDF:** Served from `public/resume/Muhammad_Naeem_Resume.pdf` and configured via `resumeUrl` in `src/data/personal.ts`. Replace the PDF file in `public/resume/` whenever you update your resume.

---

## Deploying to Vercel

This project requires zero custom server configuration on Vercel.

### Option 1: Deploy via GitHub & Vercel Dashboard (Recommended)

1. Push the repository to GitHub.
   - Before pushing to a **public** repository, review whether you want local source files like `Naeem_Resume.pdf` (which contains your phone number) or `SPECIFICATION.md` excluded via `.gitignore` or kept outside the commit.
2. In the [Vercel Dashboard](https://vercel.com/new), click **Add New → Project** and import your GitHub repository.
3. Keep the auto-detected defaults:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
4. *(Optional)* Add an environment variable if you connect a custom domain:
   - `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
   - If omitted, canonical URLs, `robots.txt`, and `sitemap.xml` automatically resolve from Vercel's built-in `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` variables.
5. Click **Deploy**. Every push to `main` triggers a production deploy, and pull requests automatically generate preview URLs.

### Option 2: Deploy via Vercel CLI

```bash
npx vercel
# For production deployment:
npx vercel --prod
```

---

## Environment Variables

No environment variables are required for local development or default Vercel deployments. See `.env.example` for the optional `NEXT_PUBLIC_SITE_URL` override used for canonical and Open Graph metadata.
