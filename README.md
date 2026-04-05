# Coffee Bayt

Marketing site for Coffee Bayt, built with Next.js 14, TypeScript, and Tailwind CSS.

## Overview
- App Router project using `src/` structure
- Warm editorial cafe landing page for Coffee Bayt
- Homepage includes a curated menu preview
- Dedicated `/menu` route includes the full menu PDF download and embed

## Tech Stack
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- `framer-motion`
- `motion`
- `lucide-react`

## Routes
- `/`
  - Hero
  - Highlights
  - Curated menu preview
  - About
  - Reviews / testimonial columns
  - Visit us
  - Footer
- `/menu`
  - Full-menu intro
  - Curated menu preview
  - Full menu PDF actions
  - Embedded menu PDF

## Commands
```bash
npm install
npm run dev
npm run lint
npm run build
npm run start
```

## Project Structure
```text
src/
  app/
    page.tsx
    menu/page.tsx
    layout.tsx
    globals.css
  components/
    Hero.tsx
    HighlightsBar.tsx
    Menu.tsx
    About.tsx
    Reviews.tsx
    VisitUs.tsx
    Footer.tsx
    WhatsAppButton.tsx
    ui/
      demo.tsx
      testimonials-columns-1.tsx
  lib/
    constants.ts

public/
  images/
  documents/
    coffee-bayt-full-menu.pdf
```

## Content Model
Most editable site content lives in [`src/lib/constants.ts`](./src/lib/constants.ts).

This includes:
- hero copy and CTAs
- nav links
- highlight cards
- curated homepage menu items
- menu page content
- reviews/testimonials
- about section copy
- visit information
- footer content

The goal is to keep copy and data edits out of component files whenever possible.

## Images
- Homepage imagery currently uses local placeholders in `public/images`
- Image slots are intentionally named so they can be replaced later with real Coffee Bayt assets
- Full menu PDF is stored in `public/documents/coffee-bayt-full-menu.pdf`

## Reviews
- The current testimonial section is based on real public review sources
- Reviewer names are real references
- Review copy is adapted/shortened, not literal verbatim in every case
- Avatar photos are stock images, not reviewer profile images

## Menu Strategy
- Homepage stays intentionally lightweight with a curated menu preview
- `/menu` is the dedicated menu destination
- The full menu is currently served through the actual PDF
- The PDF has not yet been transcribed into a fully native structured web menu

## Design Notes
- Visual direction was informed by local Stitch reference files in `.stitch/`
- Final implementation does not copy Stitch export markup directly
- Design tokens are defined in [`src/app/globals.css`](./src/app/globals.css)
- Primary fonts:
  - `Playfair Display` for headings
  - `Inter` for body text

## Current Status
- `npm run lint` passes
- `npm run build` passes

## Known Caveats
- The menu PDF appears to be an older print artifact and should not be treated as final source-of-truth pricing without confirmation
- Full PDF-to-structured-menu extraction has not been completed yet
- Some local Stitch reference files exist for design history and should stay out of the public repo

## Next Recommended Steps
- Replace placeholders with real Coffee Bayt images
- Transcribe the full PDF menu into typed structured data
- Decide whether testimonials should remain adapted or move to exact quoted excerpts
- Publish the repo once GitHub auth is fixed

## Related Docs
- Project handoff/context: [`PROJECT_CONTEXT.md`](./PROJECT_CONTEXT.md)
