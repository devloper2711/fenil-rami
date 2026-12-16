# Fenil Rami — Portfolio Frontend

Personal portfolio website for **Fenil Rami**, Python Backend & Full Stack Developer from Ahmedabad, India.

Built with **React + Vite (JavaScript)**, **Tailwind CSS**, **Framer Motion**, **Lenis**, and **React Router**.

---

## Install, Run & Build

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

### Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` outputs the bundle to `dist/` and generates static HTML entry points for `/`, `/doors/:slug`, `/projects`, `/projects/:slug`, and `/resume` via `scripts/prerender.js`.

---

## How to Edit Content (`src/data/content.js`)

All portfolio content lives in one file: `src/data/content.js` (`siteMeta`, `profile`, `contactLinks`, `navItems`, `doors`, `projects`, `techStack`, `howIWork`, `timeline`).

- **Contact links**: Replace the `TODO` values in `contactLinks` (`email`, `linkedin`, `github`, optional `phone`).
- **Portrait**: Replace `src/assets/fenil.jpg`.
- **Resume PDF**: Replace `public/Fenil_Rami_Resume.pdf`.

---

## How to Add a Project

1. Open `src/data/content.js`.
2. Add a new object inside the `projects` array with a unique `slug`, `initial`, `title`, `role`, `accentKey` (`backend` | `frontend` | `erp` | `ai`), `doors` array (e.g. `['backend', 'erp']`), `oneLiner`, `description` array, `stack` array, `contributions` array, and optional `screenshot`, `liveUrl`, and `githubUrl`.
3. The project automatically appears in the home grid, `/projects`, and every `/doors/:slug` room listed in its `doors` array.

---

## How to Add a Door

1. Open `src/data/content.js`.
2. Add a new entry to `doors` with a unique `slug`, `number`, `title`, `accentKey`, `nameplate`, `description`, and `skills` array.
3. Add a matching visual entry in `DOOR_VISUALS` inside `src/components/sections/DoorsSection.jsx` if adding a brand-new color palette.
4. Tag any relevant projects with the new door's `slug` in their `doors` array.

---

## How to Change Theme Colors

All Light (`#F7F8FA`) and Dark (`#0B0D12`) tokens live in `src/styles/tokens.css` under `:root` and `html[data-theme="dark"]`:

- Base surfaces & text: `--bg`, `--surface`, `--surface-2`, `--cream`, `--border`, `--text`, `--muted`
- 3-family palette: `--primary` / `--primary-strong` / `--primary-soft` (Teal), `--accent` / `--accent-strong` / `--accent-soft` (Orange), and `--cream` (Warm Cream/Neutral).

Theme initialization runs before first paint via the inline script in `index.html` and persists user overrides in `localStorage` (`fenil_portfolio_theme`).

## Intro Screen

The cinematic intro text (`introLabel`, `introTitle`, `introSubtitle`) lives in `src/data/content.js`. It plays once per browser session (`sessionStorage`) and can be replayed anytime by appending `?intro=1` to the URL.

---

## Deploy to Vercel or Netlify

### Vercel
1. Set **Root Directory** to `frontend`.
2. Framework Preset: **Vite** (`npm run build`, output `dist`).
3. `vercel.json` handles SPA rewrites and `/resume.pdf`.

### Netlify
1. Set **Base directory** to `frontend`.
2. Build command: `npm run build`, Publish directory: `frontend/dist`.
3. `public/_redirects` handles `/resume.pdf` and SPA fallback routes.
