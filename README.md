# Pyramids FC — Website Redesign (Concept)

**Live demo: [pyramids-fc-redesign.vercel.app](https://pyramids-fc-redesign.vercel.app)**

A redesign of the Pyramids FC website, built with **React, Vite and TypeScript**, in English and Arabic.

> Unofficial concept made for a design and development portfolio. Not affiliated with Pyramids FC.
> The crest belongs to the club. Photos are from Wikimedia Commons under their own licenses (see below).
> Fixture data is illustrative. Honours, timeline and news are real events, and each news item links to its source.

## Direction

| | |
| --- | --- |
| Product | The club's home online: the next match, the honours, the squad and club news |
| Character | Proud, direct, matchday |
| World | A night match in Cairo: navy sky, white floodlights, sky-blue shirts |
| Moments | A real photo of the 30 June Stadium behind the hero, and real player photos |
| Signature | The three peaks from the crest, used only on the active nav item and section titles |

The interface stays quiet: an ink-navy neutral ramp, one accent (the crest's sky blue), hairline borders, and no glows, gradients or decorative motion. The color comes from the photos.

## What's on the site

- **Home**: stadium hero with the next match and a live countdown, honours, first team, latest news, club story and email alerts
- **Team**: player cards with position and nationality, filterable by position
- **Matches**: next match plus upcoming fixtures and results
- **News**: three real 2025 reports, linked to CAF
- **Club**: story, key facts, timeline 2008–2025 and honours
- **Bilingual**: full English and Arabic with a mirrored right-to-left layout, IBM Plex Sans Arabic, isolated numbers and one digit system
- **Responsive**: tested at 390, 768 and 1440 px with no horizontal overflow

## Stack

React 18 · TypeScript · Vite 6 · React Router (hash routing for static hosting) · lucide-react · Fontsource (Archivo, IBM Plex Sans Arabic, JetBrains Mono)

Content lives in `src/data/club.ts` and `src/i18n/dict.ts`, ready to swap for a CMS or API.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Deployed on **Vercel**, which redeploys on every push to `main`. A GitHub Pages workflow is also included as an alternative.

## Photo credits

All photos come from Wikimedia Commons. Player photos are cropped. The full list with links is in [`public/photos/CREDITS.md`](public/photos/CREDITS.md) and in the site footer.

## Design process

The visual pass followed [unslop](https://heydamir.design/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.
