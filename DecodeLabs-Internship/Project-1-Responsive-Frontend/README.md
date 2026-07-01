# Project 1 — Responsive Frontend Interface

**DecodeLabs Full Stack Internship · Batch 2026**

A minimal, responsive task manager — **GreenDesk** — built to satisfy Project 1's brief: a clean, adaptable frontend interface using only HTML, CSS, and JavaScript, mobile-first, with no frameworks.

> Live demo: *(add your GitHub Pages link here once enabled — see [Deploying](#deploying-with-github-pages) below)*

## What it is

GreenDesk is a small, focused task tracker. You add tasks, mark them done, filter by status, and watch a growth-ring indicator fill in as you complete them. It's intentionally simple — the point of this project is the *interface engineering*, not the feature list.

## Brief requirements → how they're met

| Requirement | Implementation |
|---|---|
| HTML, CSS, and basic JavaScript only | No frameworks or build step — open `index.html` directly |
| Responsive layout for different screen sizes | Mobile-first CSS; breakpoints at `768px` (tablet) and `1024px` (desktop) |
| Clean, user-friendly UI | Single accent-led palette, generous spacing, one primary action per screen |
| Semantic HTML5 landmarks | `<header>`, `<nav>`, `<main>`, `<aside>`, `<article>`, `<footer>` |
| CSS Grid for macro layout | `app-shell` grid: sidebar + main content at desktop |
| Flexbox for micro components | Nav bar, task rows, filter pills, form layout |
| Fluid typography | `clamp()` used for headline sizing |
| State management & interactivity | Vanilla JS: add / complete / delete / filter, persisted to `localStorage` |
| Accessibility (WCAG-minded) | Skip link, visible focus states, `aria-live` regions, labelled controls, `prefers-reduced-motion` support |

## Design decisions

- **Palette** — Mocha Mousse (`#A5876F`), Ethereal Blue (`#A0D4E0`) and Moonlit Grey (`#F2F0EA`), extended with a sage green for "completed" states and a soft clay for delete/warning actions, so the UI communicates status through color, not just text.
- **Type** — Montserrat for headings, Inter for UI chrome (nav, labels, buttons), Open Sans for body copy — two families total, per the brief's constraint.
- **Signature element** — the concentric "growth ring" progress indicator in the sidebar is a deliberate callback to the ring motif already used in DecodeLabs' own branding, repurposed as a literal completion tracker.

## File structure

```
Project-1-Responsive-Frontend/
├── index.html          # Semantic structure & content
├── css/
│   └── style.css        # Mobile-first styles, tokens, breakpoints
├── js/
│   └── app.js            # State management & DOM interactivity
├── screenshots/          # Add your own screenshots here (see below)
└── README.md
```

## Running it locally

No build tools or dependencies required.

```bash
git clone https://github.com/<your-username>/DecodeLabs-Internship.git
cd DecodeLabs-Internship/Project-1-Responsive-Frontend
open index.html          # macOS
# or just double-click index.html in your file explorer
```

For live-reload while editing, any static server works, e.g.:

```bash
npx serve .
```

## Deploying with GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Source**, choose the `main` branch and set the folder to `/Project-1-Responsive-Frontend` (or move `index.html` to a dedicated `gh-pages` branch/root if your Pages setup requires it).
4. Save — GitHub will give you a live URL like `https://<username>.github.io/DecodeLabs-Internship/Project-1-Responsive-Frontend/`.
5. Add that link to the top of this README and to your submission message.

## Adding screenshots

Drop a desktop and mobile screenshot into `screenshots/` (e.g. `desktop.png`, `mobile.png`), then reference them here:

```markdown
| Desktop | Mobile |
|---|---|
| ![Desktop view](screenshots/desktop.png) | ![Mobile view](screenshots/mobile.png) |
```

## Browser support

Tested against current versions of Chrome, Firefox, Safari, and Edge. Uses CSS Grid, Flexbox, `clamp()`, and `localStorage` — all broadly supported in evergreen browsers.

## Author

Built by **[Your Name]** as part of the DecodeLabs Full Stack Internship, Batch 2026.
