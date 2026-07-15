# Yogasri K — Portfolio

A premium, dark-themed, glassmorphic personal portfolio built with React 19,
Vite, Tailwind CSS v4, and Framer Motion. Content is generated from
Yogasri K's resume and centralized in `src/data/resumeData.js`.

**Design concept:** deep indigo backdrop with gold-thread and teal-circuit
accents — inspired by zari thread on silk (a nod to "stitching traditional
garments") crossed with a technologist's palette. The signature motif is a
recurring hand-stitched thread line used as section dividers and card
borders.

## Tech Stack

- React 19 + Vite 6
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Framer Motion (animations, scroll reveals)
- React Icons
- React Router
- EmailJS (contact form)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

The site will be available at `http://localhost:5173`.

## Project Structure

```
src/
  assets/          Profile photo goes here (see assets/README.txt)
  components/      Navbar, Footer, ScrollProgress, CursorGlow,
                    ParticleBackground, BackToTop, Loader, SectionHeading
  sections/        Hero, About, Skills, Projects, Experience,
                    Achievements, Certificates, Contact
  data/            resumeData.js — single source of truth for all content
  hooks/           (reserved for future custom hooks)
  utils/           emailjs.js — EmailJS configuration
  App.jsx          Assembles all sections
  main.jsx         React root + router
  index.css        Tailwind import + design tokens + custom utilities
public/
  resume.pdf       Downloadable resume (wired to the Hero "Download Resume" button)
  favicon.svg
```

## Editing Content

All resume-derived content lives in **`src/data/resumeData.js`** — update
name, projects, skills, experience, achievements, certificates, etc. there
and every section updates automatically.

To change the profile photo, drop an image into `src/assets/` and follow
the instructions in `src/assets/README.txt`.

To update the downloadable resume, replace `public/resume.pdf` with a new file.

## Setting Up the Contact Form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com) to send messages
without a backend.

1. Create a free EmailJS account.
2. Add an **Email Service** (e.g. connect your Gmail) → copy its **Service ID**.
3. Create an **Email Template** with variables `user_name`, `user_email`,
   `subject`, `message` → copy its **Template ID**.
4. Go to **Account → General** → copy your **Public Key**.
5. Open `src/utils/emailjs.js` and replace the placeholder values:

```js
export const EMAILJS_CONFIG = {
  serviceId: "service_xxxxxxx",
  templateId: "template_xxxxxxx",
  publicKey: "xxxxxxxxxxxxxxxx",
};
```

Until this is configured, the form will show a friendly message pointing
visitors to the email address directly instead of failing silently.

## Deploying to Vercel

**Option A — Vercel CLI**
```bash
npm install -g vercel
vercel
```

**Option B — Git-based deploy**
1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output
   directory: `dist`.
4. Deploy — Vercel will build and host it automatically on every push.

A `vercel.json` is already included to handle client-side routing.

## Notes

- All animations respect `prefers-reduced-motion`.
- The cursor glow effect automatically disables itself on touch devices.
- Replace placeholder GitHub/demo links in `resumeData.js` with real
  project repository and live-demo URLs as they become available.
