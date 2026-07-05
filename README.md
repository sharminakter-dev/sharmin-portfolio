# Sharmin Akter — Portfolio

A frontend-only Next.js portfolio for a Full Stack Developer, built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open https://sharmin-portfolio-two.vercel.app/.

## Build & run production

```bash
npm run build
npm run start
```

## Updating content

All real content lives in `/data` as plain TypeScript objects — no UI component needs to change when you update content:

- `data/personal.ts` — name, tagline, about text, interests, contact info, resume link
- `data/skills.ts` — categorized skills (uses [simpleicons.org](https://simpleicons.org) CDN for logos — find any tool's slug there to add more)
- `data/education.ts` — degrees/institutions
- `data/projects.ts` — project case studies (each project auto-gets a detail page at `/projects/[slug]`)

### Adding a real project to replace a demo slot

Open `data/projects.ts` and replace one of the `isDemo: true` entries with real data. Remove the `isDemo` flag, add a real `image` (drop the file in `public/images/projects/`), `liveUrl`, and `githubUrl`. The card and detail page update automatically.

### Swapping the DevPulse screenshot

Replace `public/images/projects/devpulse-placeholder.svg` with a real screenshot (e.g. `devpulse.png`) and update the `image` path in `data/projects.ts`.

## Things still marked as placeholders

- **DevPulse project image** (`public/images/projects/devpulse.jpg`) — this is a generated mockup image, not an actual screenshot of the deployed app, and its UI doesn't match what DevPulse actually looks like. Swap in a real screenshot of the live app when you get a chance, so it matches what a visitor sees if they click through to the live demo.
- **Two "Demo Project" cards** — clearly labeled placeholders with generated mockup images, reserved for real projects. Clicking "Coming soon" on either takes visitors to a simple coming-soon page instead of a fake case study. Replace via `data/projects.ts` when you have real projects ready (remove `isDemo: true` and fill in real data).
- **Contact form** — fully validated on the client (required fields, email format, min length, loading/success/error states) but not wired to a backend yet. See the comment in `components/Contact.tsx` for where to plug in a real submission handler (API route, Formspree, Resend, etc).
- **Site domain** — `metadataBase` and sitemap currently point to a placeholder `https://sharminakter.dev`. Update this in `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts` once you have a real domain.

## Deployment

This is a static/frontend-only app — no server or database required.

### Vercel (recommended)
1. Push this repo to GitHub.
2. Import the repo at vercel.com/new.
3. Framework preset: Next.js (auto-detected). No environment variables required.

### Netlify
1. Push this repo to GitHub.
2. Import the repo at app.netlify.com.
3. Build command: `npm run build`. Publish directory: handled automatically via the Next.js Netlify plugin.

## Production readiness checklist

- [ ] Replace the DevPulse image with a real screenshot
- [ ] Replace or remove the two Demo Project cards with real projects
- [ ] Update `metadataBase` URL once a domain is live
- [ ] Confirm the Google Drive resume link is set to "Anyone with the link can view"
- [ ] Wire the contact form to a real backend/service when ready
- [ ] Run `npm run build` locally to confirm a clean production build
- [ ] Test dark/light mode and keyboard navigation end to end

## Tech stack

Next.js 14 · TypeScript · Tailwind CSS · next/font (Space Grotesk, Manrope, JetBrains Mono)
