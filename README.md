# Ekemini Ekwere — Portfolio

A Next.js portfolio site for Ekemini Ekwere, focused on product design and frontend development.

## Current status

The site is built with Next.js, React, and TypeScript. It currently includes:

- A dark editorial visual system
- A fixed navigation frame on desktop and mobile
- Home, About, Work, Lab, and Contact navigation with a moving active pill
- A mobile Vuesax menu icon that opens an inset bottom-sheet modal with a blurred backdrop
- Social icon slots that remain in the mobile navigation frame
- Work filters for All, Mobile Apps, UI Components, and Case Study
- Structured work and lab sections ready for future case studies
- A process section and centered contact footer
- A profile row with a verified name mark and rotating, scrambling role text
- A focused hero copy interaction that softens supporting words while keeping key phrases prominent
- Live time and responsive button interactions
- A responsive hero text column capped at 620px on desktop, with normal letter spacing for readable copy

The App Router foundation gives us a path to add typed case-study routes, CMS content, optimized images, metadata, and richer interactions without replacing the current design.

Case studies and social profile URLs will be added as they become available.

## Run locally

Install dependencies and start the Next.js development server:

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000/`.

## Content updates

Project entries are defined in `content.ts`. Add a typed project object there when a case study is ready. Public contact and social links are also configured in that file.

## Project structure

- `app/layout.tsx` — metadata and global app shell
- `app/page.tsx` — home route
- `app/globals.css` — visual system and responsive layout
- `components/portfolio.tsx` — interactive portfolio UI
- `content.ts` — typed editable site content
- `public/assets/icons/` — local Vuesax linear interface icons and brand-specific social icons

## Icon system

Interface icons are maintained as local outline SVGs in `public/assets/icons/` and are sized beside text to the text line height. Brand marks remain separate local assets.

