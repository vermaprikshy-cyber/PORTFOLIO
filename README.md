# SDE Portfolio

Dark minimalist portfolio built with **React + Vite + TypeScript**, designed for **Software Development Engineer (CSE — AI & ML)** internship applications.

## Quick Customization

1. Open `src/data/portfolio.ts` and replace the placeholder values (`name`, `monogram`, `location`, `links`, `projects`, `skills`, and `dsa`).
2. Update the `<title>` in `index.html` with your name.
3. Place your resume PDF at `public/resume.pdf` (or point `links.resume` to an external URL).

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deploy

```bash
npm run build
```

Push the repository to GitHub and import it into [Vercel](https://vercel.com/). `vercel.json` is already configured for Vite (`dist/` output).
