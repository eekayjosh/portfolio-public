# Ekemini Ekwere — Portfolio

A lightweight portfolio site for Ekemini Ekwere, focused on product design and frontend development.

## Current status

The site is an intentionally small, dependency-free HTML, CSS, and JavaScript project. It currently includes:

- A dark editorial visual system
- A fixed bottom navigation frame on desktop and mobile
- A mobile hamburger menu that opens as an inset bottom-sheet modal with a blurred backdrop
- Social icon slots that remain in the mobile navigation frame
- Work filters for All, Mobile Apps, UI Components, and Case Study
- Structured work and lab sections ready for future case studies
- A process section and interactive hanging portfolio pass

Case studies and social profile URLs will be added as they become available.

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static file server:

```bash
python -m http.server 8765
```

Then visit `http://127.0.0.1:8765/`.

## Content updates

Project entries are defined in `content.js`. Add a project object there when a case study is ready. Public contact and social links are also configured in that file.

## Project structure

- `index.html` — page structure and accessible navigation
- `styles.css` — visual system and responsive layout
- `script.js` — content rendering, navigation, clock, and interactions
- `content.js` — editable site content
- `assets/icons/` — local interface and social icons

