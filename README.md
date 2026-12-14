<div align="center">

<img src="src/app/icon.svg" alt="Furqan Arshad logo" width="96" />

# Furqan Arshad - Portfolio

Personal portfolio of Furqan Arshad, a full-stack developer in Lahore building fast, dependable web products with React and Next.js. It features a 3D cloth banner simulated in WebGL, soft fabric-like cards, animated project case studies and light/dark mode.

[![Live Demo](https://img.shields.io/badge/Live_Demo-furqan--portfolio--omega.vercel.app-4550c4?style=for-the-badge&logo=vercel&logoColor=white)](https://furqan-portfolio-omega.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-WebGL-000000?logo=threedotjs&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Base_UI-000000?logo=shadcnui&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-4550c4)](LICENSE)

</div>

<p align="center">
  <img src="docs/screenshots/home-dark.png" alt="Home page in dark mode, with the cloth banner hanging from its pegs" width="100%" />
</p>

| Light mode | Work |
| :---: | :---: |
| ![Home page in light mode](docs/screenshots/home-light.png) | ![Work page with category filter and project cards](docs/screenshots/work.png) |
| **Case study** | **Contact** |
| ![Pulse Analytics case study with its animated preview](docs/screenshots/case-study.png) | ![Contact page with email, links and the message form](docs/screenshots/contact.png) |

## Table of contents

- [About](#about)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Editing content](#editing-content)
- [Deployment](#deployment)
- [Demo notice](#demo-notice)
- [License](#license)

## About

This is the personal portfolio of **Furqan Arshad**, a full-stack developer who builds websites and web apps with React, Next.js and Node.js. The design is built around fabric: the hero is a printed cotton banner pegged to a line, and the cards across the site bend, ripple and swing like real material when you touch them. Underneath it's a regular, fast Next.js site. Every page works with the keyboard, reads well to screen readers and calms down for visitors who prefer reduced motion.

## Features

| Page | What it shows |
| --- | --- |
| **Home** | Location, live local time and availability · headline and intro · "See my work" and "Copy email" buttons · stats · 3D cloth banner · about snapshot with a swinging polaroid portrait · featured work · services overview · testimonials |
| **Work** (`/work`) | Every project, with a category filter. The active pill slides to the chosen category and the cards glide to their new places |
| **Case study** (`/work/<slug>`) | Role, timeline, client and year · an animated interface preview · results metrics · overview, challenge, approach and outcome · tech stack · live and repo buttons when set |
| **About** | Statement and longer story · working principles · toolkit grouped by area |
| **Experience** | Work history and education |
| **Services** | Services list · process steps on cards that flip over in 3D |
| **Contact** | Copy-email button · response time, location and social links · what happens next · a message form |
| **404** | A custom "Page not found" page |

### Highlights

- **3D cloth hero**: the banner's print is drawn on a 2D canvas and shown right away. Once the page is interactive, three.js turns it into a cloth hanging from five pegs. It moves in a light breeze, follows the pointer and lifts when you scroll fast. It only runs while it's on screen, and stays flat with reduced motion or without WebGL.
- **Soft cloth cards**: cards made of four materials (pillow, silk, hanging tag and flag) that swell, ripple, swing or wave under the pointer. They're built from CSS 3D transforms and a small light map, so the browser does the work on the GPU. Heavy setup waits for idle moments, and the animation loop stops completely once everything settles.
- **Animated project previews**: each project has a drawn interface (plain SVG, no stock images) that plays like a short screen recording when it scrolls into view and follows the light/dark theme.
- **Small touches**: a testimonial deck you can throw aside in 3D, flip cards, hanging tags at the top of each page, a seam that stitches itself as you scroll, magnetic buttons, icons that draw themselves in, and page transitions using the View Transitions API.
- **Light and dark mode**: follows the system setting until the visitor picks one, remembers the choice and never flashes the wrong theme.
- **Contact form without a backend**: validates the fields, then opens the visitor's email app with the name, project type, budget and message already filled in.
- **Accessible**: skip link, full keyboard support (flip cards turn on focus), content that stays readable for screen readers, and reduced-motion support throughout.
- **SEO ready**: page metadata, a generated social card image, `sitemap.xml` and `robots.txt`. The site URL is picked up automatically on Vercel.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| UI | React 19, [Tailwind CSS 4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) on [Base UI](https://base-ui.com/), [lucide-react](https://lucide.dev/) icons, [Sonner](https://sonner.emilkowal.ski/) toasts |
| Motion and 3D | [Motion](https://motion.dev/), [three.js](https://threejs.org/) (WebGL), custom cloth physics, View Transitions API |
| Fonts | Geist, Geist Mono and Bricolage Grotesque |
| Language | TypeScript |
| Hosting | [Vercel](https://vercel.com/) |

## Project structure

```text
src/
├── app/                   # Home, work, work/[slug], about, experience, services and contact pages
│   ├── layout.tsx         # Root layout, fonts, metadata and theme script
│   ├── icon.svg           # Browser tab icon
│   ├── opengraph-image.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── not-found.tsx      # 404 page
│   ├── globals.css        # Theme colours and animations
│   └── previews.css       # Project preview animations
├── components/
│   ├── cloth/             # WebGL hero banner, soft cloth cards, hanging tag and physics
│   ├── motion/            # Reveal, count-up, magnetic and page transition helpers
│   ├── projects/          # Project cards, category filter and drawn previews
│   ├── sections/          # Page sections (hero, story, process, testimonials, contact form...)
│   └── ui/                # shadcn/ui components
├── content/               # All site text (see Editing content)
└── lib/                   # Site URL, theme script and helpers
public/Furqan.png          # Portrait
docs/screenshots/          # Images used in this README
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or later
- [pnpm](https://pnpm.io/) (npm or yarn also work)

### 1. Clone and install

```bash
git clone https://github.com/MuddasarGhafoor/Furqan-Portfolio.git
cd Furqan-Portfolio
pnpm install
```

### 2. Run the app

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are needed.

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |

## Editing content

All text lives in [`src/content/`](src/content). Edit a file, save, and the dev server reloads.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, role, intro, location and time zone, email, socials, stats and about text |
| `projects.ts` | Case studies (cards and `/work/<slug>` pages), including which drawn preview each one shows |
| `experience.ts` | Work history and education |
| `skills.ts` | Toolkit groups |
| `services.ts` | Services, process steps and working principles |
| `testimonials.ts` | Client quotes |

Values marked `PLACEHOLDER` are examples: replace them before going live. To show real screenshots instead of a drawn preview, render an `<Image>` inside the preview panel in [`src/components/projects/project-preview.tsx`](src/components/projects/project-preview.tsx).

To receive contact form messages directly instead of opening the visitor's email app, post the form fields to a form service from [`src/components/sections/contact-form.tsx`](src/components/sections/contact-form.tsx).

## Deployment

The live version runs on Vercel:

1. Import the repository into [Vercel](https://vercel.com/new). No extra configuration is needed.
2. Deploy. The production URL is picked up automatically for metadata, the sitemap and social cards.
3. Once you connect a custom domain, set `NEXT_PUBLIC_SITE_URL` to it (for example `https://your-domain.com`).

## Demo notice

The projects, clients, numbers and testimonials on the site are realistic examples, not real work, and the email address and social links are placeholders. They're marked `PLACEHOLDER` in `src/content/` so they're easy to find and replace. An info button in the bottom right corner of the site tells visitors the same; once everything is real, remove `<ProjectNotice />` from `src/app/layout.tsx`.

## License

The source code is released under the [MIT License](LICENSE). © 2026 Muddasar Ali Ghafoor.

Furqan Arshad's portrait (`public/Furqan.png`), name and biography are **not** covered by the license and may not be reused without permission.

---

<div align="center">

Built by [MuddasarGhafoor](https://github.com/MuddasarGhafoor) · [Live demo](https://furqan-portfolio-omega.vercel.app/)

</div>
