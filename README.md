# Kim Oliver Malicdem — BI & Data Analytics Portfolio

A responsive, single-page portfolio for a Business Intelligence and Data Analytics
professional, built with React, Vite, TypeScript, and Tailwind CSS. Deploys as a static
site on GitHub Pages — no backend required.

Site structure: Hero → About → Services → Dashboards → Personal Project → Experience →
Skills → Resume → Contact.

## Features

- Sticky, responsive navigation with active-section highlighting and a mobile menu
- Dark, glass/gradient "analytics" visual theme (no gaming/template look)
- Stakeholder-facing service cards generated from the resume
- Dashboard portfolio grid with a full keyboard-accessible lightbox (Esc to close,
  click-outside to close, ←/→ to navigate)
- Featured personal-project case study (Challenge → Approach → Analysis → Insights →
  Recommendations)
- Vertical experience timeline
- Skills grouped by category (no fabricated proficiency percentages)
- Resume preview card with a real, downloadable PDF
- Contact form with a `mailto:` fallback and a Formspree-ready configuration slot
- Semantic HTML, focus states, alt text, reduced-motion support
- SEO: meta description, Open Graph/Twitter tags, canonical URL, `Person` structured
  data, `robots.txt`, `sitemap.xml`
- GitHub Actions workflow that builds and deploys to GitHub Pages on every push to `main`

## Technology stack

React · Vite · TypeScript · Tailwind CSS · Framer Motion · lucide-react

## Project structure

```text
webportfolio/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD
├── public/
│   ├── resume.pdf                 # downloadable resume (replace to update)
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   ├── dashboards/            # dashboard-1.png ... dashboard-4.png
│   │   └── project/                # project-1.jpg ... project-4.jpg
│   ├── components/                # Navbar, Footer, Lightbox
│   ├── sections/                  # Hero, About, Services, Dashboards, ...
│   ├── data/portfolio.ts          # ALL editable content lives here
│   ├── types/index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

## Local installation

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

## Editing content

Almost everything on the site is driven by **`src/data/portfolio.ts`**. You should not
need to touch component code for routine updates.

- **Personal info, summary, contact links** → `personalInfo`
- **About copy / highlights** → `aboutParagraphs`, `aboutHighlights`
- **Service cards** → `services` (icon names come from [lucide.dev](https://lucide.dev);
  add the icon to the `iconMap` in `src/sections/Services.tsx` if you use a new one)
- **Dashboard cards** → `dashboardProjects`
- **Personal project case study** → `personalProject`
- **Work experience** → `experience`
- **Skills** → `skillCategories`
- **Education / certifications** → `education`, `certifications`
- **Contact form endpoint** → `contactConfig.formspreeEndpoint`

### Replacing the resume

Replace `public/resume.pdf` with your updated file (keep the filename, or update
`personalInfo.resumeUrl` in `portfolio.ts` if you rename it).

### Replacing images

- Dashboards: replace the files in `src/assets/dashboards/` (keep the same filenames, or
  update the imports at the top of `src/data/portfolio.ts`)
- Personal project: replace the files in `src/assets/project/`

Images are imported as ES modules so Vite fingerprints and optimizes them automatically
for production — do not reference them as raw string paths.

### Contact form (no backend)

By default, the form opens the visitor's email client via a `mailto:` link containing
their message. To accept submissions directly:

1. Create a free form at [Formspree](https://formspree.io) and copy your endpoint URL.
2. Paste it into `contactConfig.formspreeEndpoint` in `src/data/portfolio.ts`.

No secret keys are required or stored in this repository.

## GitHub repository setup

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY_NAME.git
git push -u origin main
```

This project is already configured for:

- GitHub username: `malicdemkimoliver-sketch`
- Repository: `webportfolio`
- Repository URL: `https://github.com/malicdemkimoliver-sketch/webportfolio`

## GitHub Pages activation

1. Push the repository to GitHub (see commands above).
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main` (or re-run the workflow from the **Actions** tab). The included
   `.github/workflows/deploy.yml` will build the site and deploy it automatically.
5. Your site will be live at:
   `https://malicdemkimoliver-sketch.github.io/webportfolio/`

## Changing the base path

This project is configured to deploy to a **project site**
(`username.github.io/REPOSITORY_NAME/`). The base path is set in `vite.config.ts`:

```ts
base: process.env.NODE_ENV === 'production' ? '/webportfolio/' : '/',
```

- If you rename the repository, update `/webportfolio/` to match the new repo name.
- If you deploy to a **user/organization root site**
  (`https://username.github.io/`, using a repo literally named `username.github.io`),
  change the production base to `'/'` instead.

## Custom domain

1. Add a `CNAME` file inside `public/` containing your domain, e.g. `example.com`.
2. In **Settings → Pages**, add the same custom domain and enable **Enforce HTTPS**.
3. At your DNS provider, point the domain at GitHub Pages (an `A`/`ALIAS` record to
   GitHub's IPs, or a `CNAME` record to `malicdemkimoliver-sketch.github.io` for a
   subdomain).
4. When using a custom domain at the root, set `base: '/'` in `vite.config.ts`.

## Deployment troubleshooting

- **Blank page after deploy / assets 404**: the `base` in `vite.config.ts` doesn't match
  your repository name. Update it and push again.
- **Workflow fails on `npm ci`**: make sure `package-lock.json` is committed.
- **Pages shows an old version**: check the **Actions** tab — the latest run must finish
  successfully before Pages updates.
- **Resume link 404s**: confirm `public/resume.pdf` exists and was committed (it's a
  binary file — make sure it wasn't excluded).

## Validation checklist

- [x] `npm run build` succeeds with no TypeScript errors
- [x] GitHub Pages asset paths resolve under `/webportfolio/`
- [x] Resume downloads from `public/resume.pdf`
- [x] All four dashboard images and four personal-project images load
- [x] Image lightbox opens, zooms via full-resolution view, closes on Escape/outside
      click, and supports previous/next navigation
- [x] Mobile navigation menu opens/closes and links scroll to sections
- [x] External links (GitHub, LinkedIn, live project) use `target="_blank"` with
      `rel="noopener noreferrer"`
- [x] No invented resume information — all experience, skills, and certifications are
      sourced directly from the supplied resume

## Content note

Dashboard portfolio examples may use anonymized, aggregated, or demonstration data to
protect confidential business information (see the note under the Dashboards section on
the site).

## About the featured personal project

The "Gydrenzin — VLR Comp Builder" case study is built from the promotional screenshots
supplied for this portfolio. It is a data-driven web tool (Valorant team-composition
scoring against pro match data), not a traditional BI dashboard — it's included to show
applied data/automation skill outside of employer work. One line in
`src/data/portfolio.ts` (`personalProject.recommendations`) is left as an editable
placeholder because the source material didn't include next-step details; fill it in
with real information before publishing, or remove the field.
