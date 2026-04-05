# Project Context

## Overview
- Project: `coffee-bayt`
- Stack: Next.js 14 App Router, React 18, TypeScript, Tailwind CSS
- Purpose: marketing site for Coffee Bayt cafe with a curated homepage and a dedicated `/menu` route
- Current state: buildable and lint-clean

## Product Direction
- Homepage is a brand-forward landing page, not a full information dump.
- Menu strategy is split:
  - Homepage shows a short curated preview.
  - `/menu` provides access to the full menu experience.
  - The full print menu PDF is available for download and embedded on `/menu`.
- Tone and visual direction are warm, editorial, soft, and hospitality-focused rather than generic cafe-template UI.

## Design Decisions So Far
- Visual reference came from Stitch assets stored in `.stitch/`.
- The final site does not copy Stitch markup directly; it uses the Stitch screen as layout and mood reference.
- Design system is centered in [`src/app/globals.css`](./src/app/globals.css) using CSS variables:
  - `--color-cream`
  - `--color-terracotta`
  - `--color-brown`
  - `--color-sage`
  - `--color-warm-white`
- Fonts:
  - Headings: `Playfair Display`
  - Body: `Inter`
- Components intentionally avoid third-party UI libraries.

## Routes
- `/`
  - Hero
  - Highlights
  - Curated Menu preview
  - About
  - Reviews / testimonial columns
  - Visit Us
  - Footer
- `/menu`
  - Intro/header
  - Curated category preview
  - Full menu PDF actions
  - Embedded full menu PDF

## Content Architecture
- Main source of editable site content is [`src/lib/constants.ts`](./src/lib/constants.ts).
- This file currently holds:
  - hero content
  - nav links
  - highlights
  - homepage curated menu categories
  - reviews/testimonials
  - about section content
  - visit section content
  - footer content
  - `/menu` page content
- Goal: non-structural copy edits should happen in `constants.ts` instead of component files.

## Key Components
- [`src/components/Hero.tsx`](./src/components/Hero.tsx)
- [`src/components/HighlightsBar.tsx`](./src/components/HighlightsBar.tsx)
- [`src/components/Menu.tsx`](./src/components/Menu.tsx)
- [`src/components/About.tsx`](./src/components/About.tsx)
- [`src/components/Reviews.tsx`](./src/components/Reviews.tsx)
- [`src/components/VisitUs.tsx`](./src/components/VisitUs.tsx)
- [`src/components/Footer.tsx`](./src/components/Footer.tsx)
- [`src/components/WhatsAppButton.tsx`](./src/components/WhatsAppButton.tsx)
- Testimonial UI files:
  - [`src/components/ui/testimonials-columns-1.tsx`](./src/components/ui/testimonials-columns-1.tsx)
  - [`src/components/ui/demo.tsx`](./src/components/ui/demo.tsx)

## Asset Strategy
- Homepage food/interior imagery uses local placeholders from `public/images`.
- Every menu/brand image slot is intentionally named for future replacement from Instagram content.
- Full menu PDF is stored at:
  - [`public/documents/coffee-bayt-full-menu.pdf`](./public/documents/coffee-bayt-full-menu.pdf)

## Reviews / Testimonials Notes
- The current review section uses real reviewer names and review sources as references.
- The quotes are adapted/shortened, not literal verbatim reproductions.
- Reviewer avatars are stock Unsplash images, not actual reviewer profile pictures.
- If stricter authenticity is needed later, convert this section to one of:
  - exact quoted excerpts only
  - clearly labeled adapted reviews
  - anonymous paraphrased testimonials

## Menu Notes
- The current homepage menu is intentionally limited to a few featured items.
- The `/menu` page does not yet transcribe the entire PDF into structured web-native content.
- Current implementation decision:
  - keep the PDF accessible immediately
  - avoid inventing menu details that have not been cleanly extracted
- Next upgrade path:
  - manually transcribe the PDF
  - model the full menu in `constants.ts`
  - replace the embedded PDF with a full responsive native menu layout

## Repo / Publishing Notes
- Git was initialized locally on `main`.
- `.gitignore` was updated for public-repo safety.
- GitHub publishing is not complete yet because `gh auth status` showed invalid auth.
- There is no commit yet if the previous git write step was not approved.

## Important Caveats
- `.stitch/` contains local reference artifacts and should stay out of the public repo.
- The full menu PDF appears to be an older print artifact; treat it as source material, not proof that all current prices/items are final.
- The menu PDF has not been fully extracted into structured data due local tooling limitations.
- Playwright-based visual verification was blocked earlier by environment restrictions, so validation so far has primarily been lint/build plus targeted runtime checks.

## Verified Status
- `npm run lint` passes
- `npm run build` passes
- `/menu` is included in the static build

## Recommended Next Steps
- Replace the default `README.md` with a project-specific one.
- Publish the repo once GitHub auth is fixed.
- Transcribe the full PDF menu into typed data.
- Replace adapted review text with a final approved testimonial policy.
- Swap placeholder images with actual Coffee Bayt assets by slot name.
