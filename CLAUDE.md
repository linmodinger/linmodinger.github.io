# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static personal portfolio site for Lin Mödinger (UX Researcher). Three hand-authored files — no build step, no package manager, no framework.

```
.
├── index.html              all page content (single-page, anchor-linked sections)
├── assets/
│   ├── css/styles.css      all styling; design tokens as CSS custom properties on :root
│   ├── js/main.js          page interactions (no modules, no dependencies)
│   └── images/             LinMödinger_*.jpg portrait photos
├── CLAUDE.md
└── README.md
```

Image filenames contain a special character (`ö`) and are referenced from `index.html` with URL-encoded names (e.g. `assets/images/LinM%C3%B6dinger_...`).

## Running locally

Launch config is in `.claude/launch.json` and runs via `preview_start` (name: `portfolio`). It serves the directory on port 8080:

```
python3 -m http.server 8080
```

After edits, just reload the browser — there is no HMR and no watcher.

## Architecture notes

**Single-page structure.** `index.html` contains six sections with stable IDs referenced by the nav and by anchor links: `#hero`, `#about`, `#projects`, `#skills`, `#testimonials`, `#contact`. Adding/removing a section means updating the nav list (`.nav__links`) and the `sections` query in `main.js` (used for active-link highlighting) stays in sync automatically via `section[id]`.

**CSS conventions.**
- BEM-style class names (`nav__inner`, `section__header`, `about__stat-number`, `btn--primary`).
- All colors, spacing, radii, shadows, and transitions come from custom properties on `:root`. Change the palette/scale there, not inline. The bordeaux accent is `--color-accent: #7A2D3A`.
- Fonts: DM Serif Display (headings) + Inter (body), loaded from Google Fonts in `<head>`.

**JS conventions.** Everything runs inside one `DOMContentLoaded` handler in `main.js`. Four concerns, in order:
1. `.fade-in` elements get observed by an `IntersectionObserver`; elements already in the viewport on load are shown immediately (avoids a flash). Staggered delay is `index % 3 * 0.1s`.
2. Nav gets `.nav--scrolled` past 50px scroll.
3. Mobile menu toggle (`#navToggle` / `#navLinks`) and smooth scroll for `a[href^="#"]`.
4. Contact form submit is intercepted (`e.preventDefault()`) and shows a fake "Sent!" state for 3s — there is no backend. Wiring up a real endpoint means changing this handler.

New animated elements just need the `fade-in` class; no JS wiring required.

## Content placeholders

`index.html` still contains literal placeholders like `[X] years`, `[Company 1]`, `[Company 2]`. These are intentional until Lin fills them in — don't invent content for them unless asked.
