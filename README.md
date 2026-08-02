# Uddokta Growth Platform

[![Live site](https://img.shields.io/badge/live-GitHub%20Pages-1f7a5c?style=for-the-badge&logo=github)](https://hoque07.github.io/uddokta-growth-platform/)
[![CI](https://img.shields.io/github/actions/workflow/status/hoque07/uddokta-growth-platform/ci.yml?branch=main&label=CI&style=for-the-badge)](https://github.com/hoque07/uddokta-growth-platform/actions/workflows/ci.yml)
[![Deploy](https://img.shields.io/github/actions/workflow/status/hoque07/uddokta-growth-platform/deploy-pages.yml?branch=main&label=Pages&style=for-the-badge)](https://github.com/hoque07/uddokta-growth-platform/actions/workflows/deploy-pages.yml)

A polished bilingual entrepreneurship platform for founder programs, applications, events, mentorship, alumni stories, and learning resources. The project pairs a modern responsive interface with a production-oriented Supabase schema and a fully automated GitHub Pages demo deployment.

**[Explore the live demo](https://hoque07.github.io/uddokta-growth-platform/)** · **[Report an issue](https://github.com/hoque07/uddokta-growth-platform/issues)**

## Highlights

- English and Bangla experiences across more than 50 pre-rendered pages
- Responsive founder-focused design with accessible navigation and keyboard support
- Accelerator, incubator, cohort, events, alumni, mentors, partners, FAQ, and stories
- Twelve-step application flow with browser-based draft and submission demos
- Applicant dashboard and admin CMS preview
- Supabase PostgreSQL migration, Row Level Security policies, and seed data
- Automated type-checking, linting, builds, dependency updates, and GitHub Pages deployment
- Zero known npm audit vulnerabilities at the time of publication

## Technology

| Layer | Choice |
|---|---|
| Framework | Next.js 16 App Router |
| UI | React 19, TypeScript, CSS, Lucide icons |
| Data blueprint | Supabase/PostgreSQL migration and seed data |
| Quality | ESLint, TypeScript, GitHub Actions, Dependabot |
| Demo hosting | GitHub Pages static export |

## Open locally on `D:` with VS Code

The project is designed to keep its working copy, dependencies, npm cache, and build output on `D:`.

1. Open `D:\uddokta-growth-platform` in VS Code.
2. Accept the recommended extensions if prompted.
3. Choose **Terminal → Run Task → Install dependencies** once.
4. Choose **Terminal → Run Task → Start development site**.
5. Visit [http://localhost:3000](http://localhost:3000).

Or use the integrated terminal:

```powershell
cd D:\uddokta-growth-platform
npm.cmd ci
npm.cmd run dev
```

The included Windows workspace settings direct npm cache and temporary build storage to `D:\.npm-cache` and `D:\.build-temp`. `node_modules`, `.next`, and `out` remain inside the project on `D:`.

## Verification

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

To reproduce the GitHub Pages export locally:

```powershell
$env:GITHUB_PAGES="true"
$env:GITHUB_REPOSITORY="hoque07/uddokta-growth-platform"
$env:NEXT_PUBLIC_SITE_URL="https://hoque07.github.io/uddokta-growth-platform"
npm.cmd run build
```

The static site is written to `out/`.

## Main routes

| Area | Route |
|---|---|
| Home | `/` and `/bn` |
| Programs | `/programs/accelerator`, `/programs/incubator` |
| Applications | `/applications`, `/apply/cohort-06` |
| Community | `/events`, `/alumni`, `/mentors`, `/partners` |
| Resources | `/faq`, `/blog`, `/master-classes` |
| Organization | `/about`, `/contact`, `/privacy`, `/terms` |
| Accounts | `/login`, `/signup`, `/forgot-password`, `/dashboard` |
| CMS preview | `/admin` |

Prefix a route with `/bn` for its Bangla experience, such as `/bn/programs/accelerator`.

## GitHub Pages deployment

Every push to `main` runs two workflows:

1. **CI** installs locked dependencies and checks types, lint, and the standard build.
2. **Deploy GitHub Pages** repeats the quality checks, creates a repository-aware static export, uploads the `out/` artifact, and deploys it to Pages.

The Pages build automatically sets the repository base path, disables server-only image optimization, and generates every supported route ahead of time.

## Demo and production behavior

The hosted Pages site is a safe public demo. Sign-in, application drafts, and submission state use browser storage. Contact and newsletter forms show a confirmation but do not transmit or retain personal information.

For production data and identity:

1. Create a Supabase project.
2. Run `supabase/migrations/001_initial_schema.sql`, then `supabase/seed.sql`.
3. Create private `application-documents` and `master-class-videos` buckets and a public `site-media` bucket.
4. Configure authentication redirect URLs and providers.
5. Add server and browser clients with `@supabase/ssr`.
6. Replace the browser-storage demo handlers with authenticated database operations.
7. Deploy to a server-capable Next.js host rather than GitHub Pages.

Never expose `SUPABASE_SERVICE_ROLE_KEY` through a `NEXT_PUBLIC_` variable or client-side code.

## Project map

```text
app/                       Routes, metadata, sitemap, and global styles
components/SiteShell.tsx   Shared interface and interactive demo flows
lib/content.ts             Navigation, content, programs, mentors, and events
public/                    Static and social-preview assets
supabase/                  Database migration and starter seed data
.github/workflows/         CI and GitHub Pages automation
.vscode/                   One-click local development tasks
```

## Content notice

This repository contains original demonstration branding, copy, names, and data. Replace placeholder contact details, social links, people, dates, and imagery before using the platform for a real organization. Review third-party image licenses before moving from demonstration to production.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow and [SECURITY.md](SECURITY.md) for responsible vulnerability reporting. Please keep secrets, personal applicant data, and private documents out of commits and issues.
