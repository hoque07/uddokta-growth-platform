# Uddokta Growth Platform

A complete, original bilingual entrepreneurship platform inspired by the product architecture of modern accelerator websites. It includes public marketing pages, programs, cohort applications, events, alumni, mentors, partners, FAQ, stories, protected-learning previews, a multi-step application experience, applicant dashboard, admin CMS preview, API routes and a production-ready Supabase schema.

This repository does **not** copy the referenced organization's logo, private data, API, contact details or long-form content. Replace the demonstration brand, copy, people, imagery and contact information before production use.

## What is included

- Responsive homepage with program cards, impact, mentors, events, alumni story and application CTA
- English and Bangla route support (`/` and `/bn`)
- Accelerator and Incubator pages
- Applications directory with active/upcoming cohort states
- Events directory and event detail
- Alumni directory and mentor directory/profile
- Partner directory, searchable FAQ and blog/article pages
- Login, signup and password-reset screens
- 12-step autosaving application wizard
- Applicant dashboard with draft/submitted state
- Admin CMS dashboard preview
- Newsletter and contact API validation with Zod
- Sitemap, robots file, metadata, accessibility and responsive navigation
- Supabase PostgreSQL migration, Row Level Security policies and starter seed data
- GitHub Actions CI and Vercel-ready setup

## Demo behavior versus production behavior

The ZIP runs immediately without credentials. Demo sign-in, application drafts and submission status use browser storage so you can test the complete interface locally.

For production, connect Supabase and replace the demo browser-storage handlers with Supabase Auth and database calls. The schema already includes profiles, roles, programs, translations, cohorts, applications, answers, documents, status history, mentors, partners, alumni, events, blogs, FAQs, master classes, lesson progress, newsletter subscribers, media, settings, navigation, testimonials, notifications and audit logs.

## Prerequisites

- Node.js 22 LTS or newer
- npm 10 or newer
- VS Code
- Git
- A Supabase account for production authentication/database/storage
- A Vercel account for deployment

## Run in VS Code

1. Extract the ZIP.
2. Open VS Code.
3. Choose **File → Open Folder** and select `uddokta-growth-platform`.
4. Open **Terminal → New Terminal**.
5. Run:

```bash
npm install
npm run dev
```

6. Open `http://localhost:3000`.

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Main routes

| Area | Route |
|---|---|
| Homepage | `/` and `/bn` |
| Programs | `/programs/accelerator`, `/programs/incubator` |
| Applications | `/applications`, `/apply/cohort-06` |
| Community | `/events`, `/events/all`, `/alumni`, `/mentors`, `/partners` |
| Resources | `/faq`, `/blog`, `/master-classes` |
| Organization | `/about`, `/contact`, `/privacy`, `/terms` |
| Accounts | `/login`, `/signup`, `/forgot-password`, `/dashboard` |
| CMS preview | `/admin` |

Prefix any route with `/bn` to use the Bangla navigation and homepage copy, for example `/bn/programs/accelerator`.

## Supabase setup

1. Create a Supabase project.
2. Open **SQL Editor**.
3. Run `supabase/migrations/001_initial_schema.sql`.
4. Run `supabase/seed.sql`.
5. In **Storage**, create private buckets named `application-documents` and `master-class-videos`, plus a public `site-media` bucket.
6. In **Authentication → URL Configuration**, add your local and production callback URLs.
7. Copy `.env.example` to `.env.local` and fill in your project values.
8. Create server and browser Supabase clients with `@supabase/ssr`, then replace the clearly labelled demo handlers in `components/SiteShell.tsx`.

Never place `SUPABASE_SERVICE_ROLE_KEY` in client-side code or expose it through a `NEXT_PUBLIC_` variable.

## Google OAuth

1. Create an OAuth 2.0 web application in Google Cloud Console.
2. Add the Supabase callback shown in **Authentication → Providers → Google**.
3. Add the client ID and secret in Supabase.
4. Enable Google and test both local and production callback routes.

## Create the first admin

After the user signs up, run this in the Supabase SQL editor, replacing the email:

```sql
update public.profiles
set role = 'super_admin'
where id = (select id from auth.users where email = 'your-email@example.com');
```

Do not expose a public “make admin” function.

## GitHub push from VS Code

Create an empty GitHub repository, then run in the VS Code terminal:

```bash
git init
git add .
git commit -m "feat: launch bilingual founder platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

If Git asks you to authenticate, use GitHub's browser sign-in or a personal access token. Do not paste a GitHub account password into the terminal.

## Vercel deployment

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import it.
3. Keep the detected Next.js settings.
4. Add the values from `.env.example` under **Settings → Environment Variables**.
5. Deploy.
6. Add the final domain to Supabase Auth redirect URLs.
7. Update `NEXT_PUBLIC_SITE_URL` and redeploy.

GitHub Pages is not suitable for the production version because authentication, server routes and database access require a server-capable platform.

## Content and branding

- Main demonstration content lives in `lib/content.ts`.
- Global branding and layout are in `app/globals.css`.
- The unified route renderer and interactive flows are in `components/SiteShell.tsx`.
- Replace all placeholder social links, email, address, partner names, mentor profiles and image URLs before launch.
- For a production CMS, connect the admin forms to the supplied database tables and enforce role checks on the server.

## Security checklist before launch

- Replace demo auth and local-storage application persistence
- Verify all Row Level Security policies with applicant and staff test accounts
- Add private Storage policies for documents and lessons
- Add rate limiting and CAPTCHA to public forms
- Configure transactional email through Resend or a similar provider
- Sanitize CMS rich text before rendering
- Review privacy and terms pages with qualified counsel
- Use signed, short-lived URLs for protected documents and videos
- Add audit entries for every administrator mutation

## Known limitations

- This ZIP is a high-fidelity, fully navigable product build with demo-mode interactions. Real user accounts, outgoing email, protected uploads, CMS writes and reviewer workflows require your Supabase and email credentials.
- Bangla localization covers global navigation and the primary homepage voice. The data structure and routing support the full locale, but remaining demonstration page copy should be translated in the CMS before production.
- Demonstration photos load from Unsplash. Download appropriately licensed final media into `public/` for a self-hosted production release.

## Suggested first production commits

```text
feat: connect Supabase authentication
feat: persist application drafts and uploads
feat: connect public content to CMS tables
feat: add reviewer workflow and audit log
feat: complete Bangla content migration
test: cover critical applicant and admin journeys
```
