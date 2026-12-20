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
| Moments | A full-screen stadium hero with a giant condensed headline, a trophy cabinet, a swipeable squad rail |
| Signature | The three peaks from the crest: in the hero, the 2025 titles band, the club story and the signup block |

Ink navy with the crest's sky blue as the only accent. Display type is Archivo at 72% width in caps (Alexandria in Arabic). Every photo gets the same navy duotone and shows its true colour on hover, so photos from different sources read as one set. Motion is limited to masked headline reveals, a slow settle on the hero photo, scroll reveals, count-up numbers and one slow band of titles. Reveals are driven by a single scroll check that also reveals anything already scrolled past, so fast scrolling can never leave a section blank.

## What's on the site

- **Home**: stadium hero, next match with a live countdown, 2025 titles band, trophy cabinet, squad rail, key numbers, latest news, club story and email alerts
- **Team**: player cards with position and nationality, filterable by position
- **Matches**: next match plus upcoming fixtures and results
- **News**: three real 2025 reports, linked to CAF
- **Club**: story, key facts, numbers, timeline 2008–2025, stadium and trophy cabinet
- **Bilingual**: full English and Arabic with a mirrored right-to-left layout, Alexandria and IBM Plex Sans Arabic, isolated numbers and one digit system
- **Responsive**: tested at 390, 768 and 1440 px with no horizontal overflow

## Stack

React 18 · TypeScript · Vite 6 · React Router (hash routing for static hosting) · lucide-react · Fontsource (Archivo, Alexandria, IBM Plex Sans Arabic, JetBrains Mono)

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

An earlier visual pass followed [unslop](https://heydamir.design/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.
