# Pyramids FC — Website Redesign (Concept)

**🔗 Live demo: [pyramids-fc-redesign.vercel.app](https://pyramids-fc-redesign.vercel.app)**

A ground-up redesign of the Pyramids FC website, built with **React + Vite + TypeScript**.
The brief: make the digital home feel like what the club has become — **Champions of Africa** — and cut everything that doesn't serve fans.

> ⚠️ Unofficial concept made for a design/development portfolio. Not affiliated with Pyramids FC.
> The crest belongs to the club. Squad, fixtures and news content is illustrative sample data.

## Creative direction — "The Ascent"

The crest is three snow‑capped peaks, so the whole site is designed as a **climb to the summit**:

- **Peaks as a visual system** — the crest's three peaks become layered parallax mountain ranges, drawn in on load.
- **Altitude meter** — page scroll is shown as a climb from `0000M` to `2025M` (the year the club reached the top of Africa).
- **Kinetic typography** — ultra‑wide variable type (Archivo, `wdth 125`) with masked line reveals, outline/solid contrast.
- **Brand palette taken from the crest** — navy `#1A365C`, sky `#7CA4D8`, white, with gold reserved for trophies.

## Highlights

| Feature | Notes |
| --- | --- |
| Preloader | Crest + altitude counter, curtain wipe out (once per session) |
| Hero | Mouse‑following glow, parallax crest/peaks, staggered headline |
| Match centre | Next fixture with live flip countdown |
| Honours | Pinned section where vertical scroll drives a horizontal trophy rail |
| Squad | Filterable cards with shared layout animation |
| News | Bento grid |
| Manifesto | Word‑by‑word scroll‑linked reveal |
| Club page | "Ascent" timeline with a scroll‑filled spine |
| Bilingual | Full **English / Arabic** with real RTL layout (Cairo font for Arabic) |
| Polish | Lenis smooth scroll, custom cursor, film grain, page transitions, `prefers-reduced-motion` support, mobile drawer |

## Content strategy

What was kept and promoted: next match & tickets, honours, squad, news, club story.
What was cut: clutter, duplicated menus and low‑value blocks. Every section answers a fan question:
*When do we play? What have we won? Who plays for us? What's new? Who are we?*

## Stack

React 18 · TypeScript · Vite 6 · Framer Motion · Lenis · React Router (hash routing for static hosting) · Fontsource (self‑hosted fonts)

All content lives in `src/data/club.ts` and `src/i18n/dict.ts`, ready to be swapped for a CMS/API.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Deployed on **Vercel** (auto-deploys on every push to `main`). A GitHub Pages workflow is also included as an alternative.

Push to `main` — the included GitHub Actions workflow builds and publishes to **GitHub Pages**
(enable *Settings → Pages → Source: GitHub Actions* once).

## Structure

```
src/
  components/   Peaks, Honours, MatchCard, Countdown, PlayerCard, NewsBento, Ascent, Manifesto, Nav, Footer…
  pages/        Home, Team, Matches, News, Club, NotFound
  data/         club.ts — honours, timeline, squad, fixtures, news
  i18n/         EN/AR dictionary + provider (sets lang/dir)
  styles/       global.css — design tokens & components
```
