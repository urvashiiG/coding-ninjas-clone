# Coding Ninjas Clone — Skill Internship (Slab 2)

A front-end clone of the Coding Ninjas landing page, built with **React** and
**Tailwind CSS**, including client-side routing with `react-router-dom`.

## Domain
Front-End Development (React, Tailwind)

## What's included
- Responsive Navbar with mobile menu
- Dark hero section ("Get the tech career you deserve. Faster.")
- Stats strip (alumni, hiring companies, colleges, unicorns)
- Programs / courses grid
- Testimonials section
- Call-to-action banner
- Footer with link columns
- Client-side routing (`/`, `/courses`, `/about`) via react-router-dom

## Tech stack
- React 18
- Tailwind CSS 3
- Vite
- react-router-dom

## Getting started locally

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (usually http://localhost:5173)
```

To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
coding-ninjas-clone/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Stats.jsx
│   │   ├── Courses.jsx
│   │   ├── Testimonials.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   └── pages/
│       ├── Courses360.jsx
│       └── About.jsx
```

## Pushing this to GitHub for submission

1. Create a new empty repository on GitHub (no README/license, since we
   already have files) — e.g. `coding-ninjas-clone`.
2. In this project folder, run:

```bash
git init
git add .
git commit -m "Slab 2: Coding Ninjas front-end clone (React + Tailwind)"
git branch -M main
git remote add origin https://github.com/<your-username>/coding-ninjas-clone.git
git push -u origin main
```

3. Copy the repository URL (e.g.
   `https://github.com/<your-username>/coding-ninjas-clone`) and submit that
   link as your task submission before the deadline (6th August, 2026).

### Optional: deploy a live link (recommended for submission)
- **Vercel**: import the GitHub repo at vercel.com → it auto-detects Vite →
  deploy. You'll get a live URL to submit alongside the repo link.
- **Netlify**: `npm run build`, then drag-and-drop the `dist` folder at
  app.netlify.com/drop, or connect the GitHub repo for auto-deploys.

## Notes
This is an original recreation (layout, structure, and component
architecture) inspired by the public Coding Ninjas landing page for
educational/practice purposes as part of the internship task — not a
byte-for-byte copy of their code or assets.
