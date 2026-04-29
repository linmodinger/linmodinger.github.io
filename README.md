# Lin Mödinger — Portfolio

Static personal portfolio site for Lin Mödinger (UX Researcher).
Hand-authored HTML, CSS, and JS — no build step, no framework, no dependencies.

## Structure

```
.
├── index.html          single-page site
├── assets/
│   ├── css/            stylesheet
│   ├── js/             interactions
│   └── images/         portrait photos
├── CLAUDE.md           guidance for Claude Code
└── README.md
```

## Run locally

From the project root:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080/>. Reload the browser after edits — there is
no watcher or hot reload.

## Editing

- **Content & layout** → `index.html`
- **Styling** → `assets/css/styles.css` (design tokens are CSS custom
  properties on `:root` — change colors, spacing, etc. there, not inline)
- **Behavior** → `assets/js/main.js`
- **New photos** → drop into `assets/images/` and reference from `index.html`
  with URL-encoded names if they contain special characters
