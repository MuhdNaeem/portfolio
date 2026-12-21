# Portfolio Website --- Project Specification

> **Document type:** Master specification and implementation prompt\
> **Project owner:** Muhammad Naeem\
> **Deployment target:** Vercel\
> **Primary goal:** Build a polished, professional personal portfolio
> website that presents my engineering experience, technical strengths,
> projects, education, and achievements to recruiters, engineering
> managers, and potential clients.

------------------------------------------------------------------------

## 1. Instructions to the Coding Assistant

You are acting as a senior product designer, UI/UX designer, and senior
frontend engineer. Your responsibility is to plan and implement a
complete, production-quality personal portfolio website for Muhammad
Naeem.

Treat this document as the source of truth for the project.

### Working rules

1.  Read this entire specification before writing code. Inspect the
    existing repository and its conventions before making changes.
2.  Implement the project in the **four phases** defined in Section 10.
    Complete and verify each phase before moving to the next.
3.  Do not attempt to implement the entire website in one rushed pass.
    Keep the code maintainable and the implementation reviewable.
4.  Do not invent personal details, employment history, project
    outcomes, client names, performance metrics, certifications, or
    achievements. Use only the information in this document. If
    information is missing, leave a clearly marked content placeholder
    or ask for it.
5.  Keep personal content separate from presentation components wherever
    practical. Adding another project or updating a skill should be
    straightforward and should not require redesigning the site.
6.  Use reusable components, semantic HTML, accessible interactions,
    responsive layouts, and consistent design tokens.
7.  Do not add unnecessary backend infrastructure, databases,
    authentication, or an admin dashboard. This is initially a personal
    portfolio, not a SaaS product.
8.  Do not use fake buttons, dead links, placeholder navigation, or
    decorative interactions that do nothing. If a feature cannot be
    completed without information or credentials, document that clearly.
9.  Do not expose secrets or private credentials in source code. Any
    optional external service integration must use environment
    variables.
10. Before finishing each phase, run the relevant checks, fix errors,
    and summarize what was completed and what remains.

### Definition of success

The final website should make it immediately clear: - Who Muhammad Naeem
is. - What kind of software engineer he is. - What backend and cloud
engineering problems he has worked on. - Which technologies he uses. -
What he has built. - How a recruiter or potential collaborator can
contact him.

The result should feel like a carefully crafted engineer's
portfolio---not a generic template, a resume pasted onto a webpage, or
an over-animated design experiment.

------------------------------------------------------------------------

## 2. Personal Information and Verified Resume Content

Use the following information as the initial source content.

### Identity and contact

-   **Name:** Muhammad Naeem
-   **Professional positioning:** Backend Software Engineer
-   **Location:** Lahore, Pakistan
-   **Email:** naeemkhan.khilji.ds@gmail.com
-   **LinkedIn:** https://linkedin.com/in/muhammad-naeem
-   **GitHub:** https://github.com/MuhdNaeem

The phone number in the resume is +92 318 8073501. Do not make the phone
number a prominent public-facing element by default. Email and
professional profile links should be the primary contact methods. Make
the phone number easy to add or remove through the central content
configuration.

### Professional summary

Use this as a starting point, and refine the wording for readability
without adding unsupported claims:

> Backend Software Engineer with experience building backend services,
> REST APIs, automation workflows, and event-driven serverless systems.
> Experienced with Python, AWS, distributed processing, cloud
> infrastructure automation, and testing reliable calculation services.
> Interested in building scalable, maintainable systems and solving
> practical engineering problems.

Do not claim a specific total number of years of experience unless it is
confirmed separately.

### Work experience

#### Nexario

-   **Role:** Software Engineer (Backend)
-   **Dates:** September 2025 -- Present
-   **Location:** Lahore, Pakistan

Resume-supported responsibilities and contributions: - Architected an
event-driven serverless platform on AWS using Lambda, API Gateway, SNS,
and SQS, implementing asynchronous event fan-out with Dead-Letter Queues
(DLQ) for resilient execution. - Engineered high-throughput calculation
services with optimized state retrieval, idempotency, and accumulator
mechanisms, enabling efficient and reliable processing at scale. -
Automated modular cloud infrastructure via AWS CDK and built a
regression test framework with property-based testing (Hypothesis) to
verify mathematical invariants and determinism across 16 jurisdictions.

Present these as concise, readable achievement bullets. Do not invent
percentages, transaction volumes, cost savings, or other metrics.

#### Techtics.ai

-   **Role:** Backend & Automation Engineer
-   **Dates:** June 2025 -- September 2025
-   **Location:** Lahore, Pakistan

Resume-supported responsibilities and contributions: - Built
webhook-driven integrations and custom REST APIs in n8n to automate
reliable data synchronization between marketing platforms and
databases. - Engineered fault-tolerant web scraping pipelines with
custom rate-limiting and automated validation to ingest high-volume
prospect records.

### Projects

The portfolio must support multiple projects, but **only one project
should be published and populated in the initial release**. Use
FleetLogix as the first featured project.

#### Initial published project: FleetLogix

-   **Name:** FleetLogix
-   **Category:** Logistics & Fleet Dispatch Platform
-   **Year:** 2026
-   **Technologies:** Python, Django, PostgreSQL, Celery, Redis

Resume-supported description: - Architected an enterprise fleet dispatch
platform, unifying real-time vehicle telematics, moving crew scheduling,
and job lifecycles into a central management system. - Engineered
asynchronous background task queues with Celery and Redis for periodic
vehicle status tracking, automated alerts, and multi-tenant security
enforcement.

Project presentation requirements: - Give FleetLogix a prominent
featured-project treatment. - Clearly show its purpose, problem domain,
key capabilities, and technology stack. - Use a project image or visual
placeholder only if it can be created without falsely implying that it
is an actual product screenshot. Prefer a tasteful abstract product
visual if no real screenshot is supplied. - Do not invent a live demo
URL, repository URL, customer, production status, or product metrics.
Hide unavailable links instead of showing non-functional buttons.

#### Future project support

The content architecture must make it easy to add more projects later.
Smart V-Mail is a project listed on the resume and can be added in a
future content update:

-   **Name:** Smart V-Mail
-   **Category:** Voice-Activated Email Platform
-   **Year:** 2024
-   **Technologies:** Python, Flask, Gmail API, OAuth 2.0, WebSockets
-   **Resume-supported description:** Developed a voice-driven email
    management system integrating the Gmail REST API with OAuth 2.0 for
    secure hands-free composition, query search, and scheduling.
    Implemented RESTful endpoints and WebSockets for low-latency speech
    action handling, backed by automated unit and integration test
    suites in Pytest.

Do not publish Smart V-Mail in the initial release unless explicitly
requested. Its details are included here to guide the future project
data model.

### Education

-   **Institution:** University of the Punjab (PUCIT/FCIT)
-   **Degree:** Bachelor of Science in Data Science
-   **Dates:** December 2021 -- July 2025
-   **Location:** Lahore, Pakistan

### Technical skills

Organize skills into readable categories rather than displaying one
overwhelming list.

**Languages** - Python - SQL - JavaScript - C/C++ - Bash - HTML/CSS

**Backend and frameworks** - Django - Flask - FastAPI - Celery - Redis -
RESTful APIs - Webhooks - Microservices

**Cloud and DevOps** - AWS Lambda - API Gateway - Cognito - SNS - SQS -
CloudWatch - AWS CDK - Docker - Linux - CI/CD

**Databases and tools** - PostgreSQL - MySQL - DynamoDB - MongoDB -
Redis - Pytest - Hypothesis - Git - GitHub - Postman - n8n

Only show skills supported by the resume. Do not imply expert-level
proficiency or assign skill percentages.

### Achievement

**ICPC 2024 Regionalist**

Qualified for and competed in the International Collegiate Programming
Contest (ICPC) Asia Topi Regional.

Give this achievement a distinct but restrained visual treatment.

------------------------------------------------------------------------

## 3. Target Audience and User Experience

### Primary audiences

1.  Recruiters evaluating engineering candidates.
2.  Engineering managers assessing technical experience.
3.  Potential clients or collaborators reviewing previous work.
4.  Developers and peers interested in the owner's work.

### Core user journey

A visitor should be able to:

1.  Understand the owner's professional identity from the first screen.
2.  Read a concise introduction and see the primary technical focus.
3.  Explore work experience and the featured project.
4.  Scan technical skills and education.
5.  Verify professional profiles through LinkedIn and GitHub.
6.  Contact the owner through a clear email action.

Prioritize clarity and credibility over decorative content.

------------------------------------------------------------------------

## 4. Design Direction

### Overall visual identity

Create a modern, minimal, premium-looking engineering portfolio.

The visual language should communicate: - Technical competence. -
Professionalism. - Attention to detail. - Confidence without
exaggeration. - A practical engineering mindset.

### Design references and inspiration

Use the quality and polish associated with excellent modern developer
portfolios and editorial technology websites. Do not copy another
website's layout or branding.

### Visual guidelines

-   Use a clean, restrained color palette.
-   Prefer a dark or light theme with strong contrast and a coherent
    accent color. Choose one as the default and make the result feel
    intentional.
-   Use generous whitespace and consistent spacing.
-   Use a clear typographic hierarchy with highly readable body text.
-   Use subtle borders, restrained shadows, and carefully designed
    cards.
-   Keep animations subtle, purposeful, and fast.
-   Avoid excessive gradients, glowing effects, glassmorphism
    everywhere, oversized decorative blobs, and unnecessary motion.
-   Avoid generic stock photos of people or offices.
-   Do not generate a fake portrait or imply that an abstract
    illustration is the owner's photograph.
-   Use simple, consistent icons where they improve comprehension.
-   Keep the interface visually consistent across every section.

### Responsive behavior

The site must work well on: - Large desktop screens. - Standard
laptops. - Tablets. - Mobile phones.

Mobile is not an afterthought. Navigation, typography, project cards,
spacing, and buttons must be deliberately adapted for smaller screens.
Prevent horizontal overflow.

### Theme

A light/dark theme toggle is desirable if it can be implemented cleanly.
Persist the visitor's choice using an appropriate browser preference
mechanism. Respect the operating system's theme when no saved preference
exists. If the toggle compromises delivery quality or accessibility,
prioritize one excellent theme over two incomplete themes.

------------------------------------------------------------------------

## 5. Website Structure and Required Sections

Build a single-page portfolio with clear navigation and well-separated
sections. A multi-page architecture is not required for the initial
release.

### A. Navigation

Include: - A compact text-based personal brand, such as `Muhammad Naeem`
or `MN`. - Links to About, Experience, Projects, Skills, and Contact. -
A theme toggle if implemented. - A clear mobile navigation experience.

Navigation should scroll to the correct section and indicate the active
section where appropriate. Ensure anchor targets are not hidden behind a
sticky header.

### B. Hero section

This is the most important first impression.

Include: - Name: Muhammad Naeem. - Professional title: Backend Software
Engineer. - A concise, strong introduction based on the verified
professional summary. - Location: Lahore, Pakistan. - Primary CTA:
Contact Me (email link). - Secondary CTA: View Projects (scrolls to
projects). - GitHub and LinkedIn links.

The hero should have a distinctive visual composition. A restrained
technical motif or abstract system-inspired visual is acceptable. Do not
add fake terminal output, fake code activity, fake statistics, or
unsupported claims.

### C. About section

Explain the owner's professional interests and engineering focus using
resume-supported information.

Possible themes: - Backend development with Python. - REST APIs and
integrations. - Event-driven and serverless architecture. - AWS
infrastructure and asynchronous processing. - Reliability, testing, and
maintainable software.

Write naturally in first person if appropriate. Avoid generic phrases
such as "passionate rockstar developer" or unsupported claims about
being an industry leader.

### D. Experience section

Display the two roles in a clean timeline or structured experience
layout.

For each role show: - Company. - Position. - Dates. - Location. -
Concise achievement bullets.

Use a clear visual distinction between roles. Do not add company logos
unless legitimate assets are provided or reliably available.

### E. Featured projects section

Display FleetLogix as the sole initial project.

Each project should be represented by a reusable project component
with: - Project title. - Short category or description. - Year. -
Technology tags. - Key project details. - Optional image or visual. -
Optional live demo and repository links.

Hide optional links when their URLs are not provided. Do not render
empty buttons.

The section should be designed to accommodate multiple projects
naturally. When more project entries are added to the data source, the
UI should render them without requiring changes to the project
component.

### F. Technical skills section

Display grouped skills using compact tags, lists, or another readable
layout.

Avoid: - Skill progress bars. - Arbitrary percentage ratings. - Claims
such as "100% Python." - A large, unstructured wall of technology logos.

The section should be easy to scan and easy to update.

### G. Education section

Display the degree, institution, dates, and location in a concise
education card or timeline item.

### H. Achievement section

Highlight ICPC 2024 Regionalist status and the Asia Topi Regional
participation.

Keep the wording accurate and do not imply a ranking or award that is
not listed in the resume.

### I. Contact section

Include: - A short invitation to connect. - A prominent email link using
`mailto:naeemkhan.khilji.ds@gmail.com`. - LinkedIn and GitHub links. -
Location: Lahore, Pakistan.

An actual contact form is optional and should not be added unless it can
submit messages reliably through a configured service. Do not build a
form that only displays a fake success message.

### J. Footer

Include: - Muhammad Naeem. - Copyright year generated dynamically. -
LinkedIn and GitHub links. - A restrained closing line.

------------------------------------------------------------------------

## 6. Technical Architecture

### Recommended stack

Use the following stack unless the existing repository has a strong
reason to use an equivalent alternative:

-   **Framework:** Next.js with App Router.
-   **Language:** TypeScript.
-   **Styling:** Tailwind CSS.
-   **Icons:** Lucide or another lightweight, consistent icon library.
-   **Deployment target:** Vercel.
-   **Content source:** Local typed TypeScript data/configuration files.

Use current stable, mutually compatible versions at implementation time.
Do not install unnecessary dependencies.

### Architecture principles

-   Keep components small and reusable.
-   Use TypeScript types for project and personal content.
-   Separate content from UI.
-   Keep styling consistent through reusable tokens and shared patterns.
-   Use server components by default in Next.js. Add client components
    only where interactivity requires them.
-   Avoid unnecessary global state.
-   Avoid unnecessary API routes and server infrastructure.
-   Keep the initial site statically renderable where practical.

### Suggested folder structure

Adapt this to the repository if it already has a sensible structure.

``` text
portfolio/
├── public/
│   ├── images/
│   ├── icons/
│   └── resume/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Education.tsx
│   │   │   ├── Achievements.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── SectionHeading.tsx
│   │       ├── ProjectCard.tsx
│   │       ├── ExperienceItem.tsx
│   │       └── SocialLinks.tsx
│   ├── data/
│   │   ├── personal.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── education.ts
│   ├── lib/
│   │   └── utils.ts
│   └── types/
│       └── portfolio.ts
├── .env.example
├── README.md
└── package.json
```

This is a suggested structure, not a requirement to create empty files.
Keep the actual project as simple as possible while maintaining
separation of concerns.

### Data-driven project model

Create a typed project model that supports future entries. For example:

``` ts
export type Project = {
  id: string;
  title: string;
  category: string;
  year: number;
  description: string;
  highlights: string[];
  technologies: string[];
  image?: string;
  liveUrl?: string;
  repositoryUrl?: string;
  featured?: boolean;
};
```

Store the initial FleetLogix entry in the projects data file. The
projects section should render from this array.

Adding a project in the future should normally require only adding a new
data object and its assets. It should not require modifying the project
card or section layout.

### Content management

For the initial version, use local typed data files rather than a CMS or
database.

Keep personal information, profile URLs, experience, skills, and project
details in a clear central location. Avoid hardcoding the same
information in multiple components.

A future CMS or admin interface may be considered separately if the
portfolio later needs frequent non-technical content updates. It is out
of scope for this release.

### Deployment (Vercel)

The portfolio is targeted for production deployment on **Vercel**:

-   Keep the Next.js project compatible with Vercel's zero-configuration
    Next.js build (`next build`) and static rendering.
-   Do not rely on local runtime filesystem writes, persistent server
    state, or custom Node server entrypoints.
-   Support configurable site URL metadata (e.g., `NEXT_PUBLIC_SITE_URL`
    with a safe fallback to `VERCEL_PROJECT_PRODUCTION_URL` /
    `VERCEL_URL` or localhost) so canonical URLs and Open Graph metadata
    work cleanly across local development, Vercel preview deployments,
    and the final production domain.
-   Ensure all assets live cleanly under `public/` or are imported via
    standard Next.js mechanisms so they bundle reliably on Vercel.
-   Document Git-based Vercel deployment (importing the GitHub
    repository into Vercel, optional custom domain, and any environment
    variables) in `README.md`.

------------------------------------------------------------------------

## 7. Quality, Accessibility, SEO, and Performance

### Accessibility

-   Use semantic HTML elements.
-   Ensure keyboard navigation works.
-   Provide visible focus states.
-   Use accessible labels for icon-only buttons.
-   Maintain sufficient color contrast.
-   Provide useful alt text for meaningful images.
-   Respect reduced-motion preferences.
-   Ensure mobile navigation can be operated with a keyboard and
    assistive technology.

### SEO

Add: - A meaningful page title. - A concise meta description. - Open
Graph metadata. - A suitable favicon. - A canonical URL placeholder that
can be configured after the domain is known. - Descriptive section
headings. - Appropriate semantic structure.

Suggested title:

`Muhammad Naeem | Backend Software Engineer`

Suggested meta description:

`Portfolio of Muhammad Naeem, Backend Software Engineer based in Lahore, Pakistan. Explore backend engineering experience, Python, AWS, serverless systems, and projects.`

Do not add structured data with unverified information.

### Performance

-   Optimize images and use appropriate formats and dimensions.
-   Avoid unnecessarily large animation libraries.
-   Minimize client-side JavaScript.
-   Avoid layout shifts.
-   Use efficient fonts and loading strategies.
-   Keep the site fast on ordinary mobile connections.

### Browser and functional checks

Verify: - Navigation links work. - Email link opens the correct email
destination. - LinkedIn and GitHub links open the correct profiles. -
All sections render correctly. - Theme behavior works if included. -
Mobile navigation works. - No broken images or missing assets exist. -
No console errors or build errors remain. - No horizontal overflow
exists at common viewport widths.

### Analytics and privacy

Do not add tracking by default. If analytics are proposed, explain the
provider, data collected, and configuration required before adding it.

------------------------------------------------------------------------

## 8. Content and Asset Rules

1.  The resume is the source for initial factual content.
2.  Do not invent a personal photograph. Use no portrait until one is
    supplied.
3.  Do not fabricate project screenshots, company logos, testimonials,
    client names, certifications, or endorsements.
4.  Do not invent live project or repository URLs.
5.  Use visual placeholders only when they are clearly illustrative and
    not presented as real product screenshots.
6.  Keep all external links configurable in the content layer.
7.  Make it easy to add a resume PDF later. Do not show a Download
    Resume button until the actual PDF has been intentionally added to
    the public assets and tested.
8.  Keep the content concise enough for a recruiter to scan, while
    preserving the technical substance of the experience.

------------------------------------------------------------------------

## 9. Out of Scope for the Initial Release

Do not implement these unless explicitly requested later:

-   Admin dashboard.
-   Authentication or user accounts.
-   Database or CMS.
-   Blog engine.
-   Job application system.
-   AI chatbot.
-   Contact form requiring a third-party service.
-   Complex 3D scenes.
-   Excessive animations.
-   Fake visitor counters or analytics.
-   Fake testimonials or recommendations.
-   Fake project metrics.
-   Multiple languages.

The goal is a focused, fast, professional portfolio---not an
unnecessarily complex application.

------------------------------------------------------------------------

## 10. Four-Phase Implementation Plan

Follow these phases in order. Do not skip ahead. At the end of each
phase, report completion, files changed, checks performed, and any
decisions or blockers.

### Phase 1 --- Project Foundation and Design System

**Goal:** Establish the application foundation and a consistent visual
direction before building all the content sections.

Tasks: 1. Inspect the repository and identify its current framework,
dependencies, and conventions. 2. Set up or configure Next.js,
TypeScript, and Tailwind CSS if needed. 3. Establish the global layout,
font strategy, color palette, spacing scale, breakpoints, and reusable
design tokens. 4. Configure global styles and the root layout. 5. Build
the responsive navigation shell and footer shell. 6. Establish reusable
UI patterns for section headings, buttons, links, tags, and cards. 7.
Configure basic metadata and favicon handling. 8. Confirm the
application starts and builds successfully.

**Acceptance criteria:** - The application runs without errors. - The
design system is coherent and documented in code. - The layout is
responsive. - Shared UI patterns are reusable. - No unnecessary backend
or database has been introduced.

**Phase deliverable:** A working application foundation with the
portfolio's visual system and layout shell.

### Phase 2 --- Portfolio Content and Core Sections

**Goal:** Implement all required portfolio sections using verified
personal information.

Tasks: 1. Create typed content models and central data files. 2. Add the
verified personal information and professional summary. 3. Build the
hero and about sections. 4. Build the work experience section for
Nexario and Techtics.ai. 5. Build the projects section and publish
FleetLogix as the only initial project. 6. Ensure the project model and
UI support additional projects without component rewrites. 7. Build the
technical skills section using grouped categories. 8. Build education
and achievement sections. 9. Build the contact section with verified
email, LinkedIn, and GitHub links. 10. Ensure unavailable optional
fields and links are omitted cleanly.

**Acceptance criteria:** - All required sections are present. -
Resume-supported information is accurately represented. - FleetLogix is
the only initially published project. - Project content is data-driven
and extensible. - No invented facts, links, metrics, or credentials
appear. - The page has a clear visual hierarchy and consistent styling.

**Phase deliverable:** A complete first version of the portfolio with
real content.

### Phase 3 --- Visual Polish, Responsive Design, and Interaction

**Goal:** Bring the portfolio to a professional finish across screen
sizes and improve the visitor experience.

Tasks: 1. Refine typography, spacing, section transitions, card layouts,
and visual hierarchy. 2. Polish the hero section so the first impression
is distinctive and professional. 3. Refine the FleetLogix project
presentation. 4. Add subtle transitions and hover states where they
improve usability. 5. Implement and test mobile navigation. 6. Implement
the light/dark theme toggle if it can be delivered accessibly and
reliably. 7. Add responsive refinements for mobile, tablet, laptop, and
large desktop. 8. Verify keyboard navigation, focus states,
reduced-motion behavior, and contrast. 9. Optimize supplied assets and
remove unnecessary dependencies or visual clutter.

**Acceptance criteria:** - No horizontal overflow at common screen
sizes. - All sections remain readable and usable on mobile. -
Interactions work and have accessible states. - Visual styling is
consistent. - Animations do not interfere with reading or navigation. -
No fake functionality or dead controls remain.

**Phase deliverable:** A polished, responsive, accessible portfolio
experience.

### Phase 4 --- Final QA, SEO, Documentation, and Deployment Readiness

**Goal:** Prepare the website for public release.

Tasks: 1. Run the production build and resolve all errors and warnings
that can reasonably be fixed. 2. Run linting and type checks. 3. Test
navigation, external links, email links, theme behavior, and responsive
layouts. 4. Check image loading, metadata, page title, description, Open
Graph tags, and favicon. 5. Review the page for unsupported claims,
placeholder text, missing assets, and broken links. 6. Check performance
and address obvious avoidable issues. 7. Write a useful README with
setup, development, build, and deployment instructions. 8. Add an
`.env.example` only if environment variables are actually needed. 9.
Prepare the project for Vercel deployment and document the deployment
steps. 10. Provide a final summary of completed work and any information
still needed from the owner.

**Acceptance criteria:** - Production build succeeds. - Type checking
and linting pass, or any unavoidable existing issues are clearly
documented. - All implemented links and interactions have been tested. -
SEO basics are present. - README contains clear setup and deployment
instructions. - No secrets are committed. - The website is ready to
deploy.

**Phase deliverable:** A verified, documented, deployment-ready
portfolio.

------------------------------------------------------------------------

## 11. Final Review Checklist

Before declaring the project complete, verify each item.

### Content

-   [ ] Name and professional title are correct.
-   [ ] Email, LinkedIn, and GitHub URLs are correct.
-   [ ] Nexario experience is accurate.
-   [ ] Techtics.ai experience is accurate.
-   [ ] FleetLogix is the only initial published project.
-   [ ] Project architecture supports adding more entries.
-   [ ] Skills are grouped and accurate.
-   [ ] Education dates and institution are accurate.
-   [ ] ICPC achievement is accurately described.
-   [ ] No unsupported claims or fabricated metrics are present.

### Design and usability

-   [ ] Professional first impression.
-   [ ] Clear navigation and section hierarchy.
-   [ ] Consistent spacing and typography.
-   [ ] Responsive on mobile, tablet, and desktop.
-   [ ] No horizontal overflow.
-   [ ] Accessible focus and keyboard behavior.
-   [ ] No dead buttons or broken links.
-   [ ] No fake portrait, testimonials, or product screenshots.

### Engineering

-   [ ] Reusable components.
-   [ ] Centralized typed content.
-   [ ] Project list is data-driven.
-   [ ] No unnecessary backend or database.
-   [ ] No exposed secrets.
-   [ ] Production build succeeds.
-   [ ] Type checks and linting are clean.
-   [ ] Project is ready for zero-config Vercel deployment.
-   [ ] README and deployment instructions are complete.

------------------------------------------------------------------------

## 12. How to Work With the Owner

At the beginning, inspect the repository and briefly explain the
implementation approach. Then start Phase 1.

Do not ask for information that is already supplied in this document. If
a genuinely essential decision is missing, ask one concise question and
explain why it blocks progress. For non-essential missing content, use a
safe omission or clearly identified placeholder.

Do not stop after generating a plan or mockup. The assignment is to
implement the working website, phase by phase.

At the end of each phase, provide: - What was implemented. - Important
files created or modified. - Checks run and their results. - Any
remaining blockers or owner inputs needed. - Confirmation of whether the
phase acceptance criteria have been met.

**Final instruction:** Build a distinctive, credible, technically
polished portfolio that represents Muhammad Naeem accurately and makes
future content updates---especially adding projects---simple and
maintainable.
