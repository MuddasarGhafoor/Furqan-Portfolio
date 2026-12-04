# Furqan Arshad, Portfolio

Personal portfolio of Furqan Arshad, a full-stack developer in Lahore building fast, dependable web products with React and Next.js.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS v4 with shadcn/ui on Base UI
- Motion for scroll and entrance animations (respects "reduce motion")
- lucide-react icons, sonner toasts, Geist and Geist Mono fonts

## Features

- Light and dark mode that follows the system until the visitor picks one
- Home page: hero, selected work, about, experience, toolkit, services, testimonials, contact
- `/projects` with a category filter, and a case study page for every project
- Drawn interface previews for each project (SVG, theme-aware, no stock images)
- Contact form with validation that opens the visitor's email app, pre-filled
- SEO: metadata, generated social image, sitemap and robots.txt

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Editing content

All text lives in `src/content/`:

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, intro, email, socials, stats, about text |
| `projects.ts` | Case studies (cards and `/projects/<slug>` pages) |
| `experience.ts` | Work history and education |
| `skills.ts` | Toolkit groups |
| `services.ts` | Services, process steps and working principles |
| `testimonials.ts` | Client quotes |

Values marked `PLACEHOLDER` are examples: replace them before going live.

## Deploying

Import the repository on [Vercel](https://vercel.com/new). The site URL used in metadata is picked up automatically on Vercel; set `NEXT_PUBLIC_SITE_URL` once a custom domain is connected.
