# LaunchPad — Responsive Internship Board

An accessible, responsive internship listing board built with **semantic HTML5, modern CSS Grid/Flexbox, and vanilla JavaScript** (no frameworks).

> Built for **Task 02: Responsive Internship Board** — Full Stack Development Internship.

## Live Demo

- **Repository:** https://github.com/muthu2007890-cell/k
- **Live Preview:** https://muthu2007890-cell.github.io/k/

## Features

- **Reusable data-driven cards:** Loads internship records from [`data/internships.json`](data/internships.json).
- **Search & multi-filter controls:** Search by role, company, city, or skill; filter by domain (dropdown or quick-filter chips) and work mode (`Remote`, `Hybrid`, `On-site`); sort by newest, stipend, deadline, or title.
- **Empty, loading, and error states:** Clear recovery actions when no roles match or when JSON data fails to load (including a built-in sample fallback for direct `file://` preview).
- **Accessible interactions:**
  - Skip-to-content link and semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`)
  - Explicit `<label>` associations on every form input and select control
  - Visible `:focus-visible` outlines and full keyboard support (`Tab`, `Shift+Tab`, `Escape` to close modal, focus trap and focus restoration)
  - `aria-live="polite"` status announcements for filter counts and actions
  - Respects `prefers-reduced-motion`
- **Bookmark & quick apply (demo):** Save roles and submit validated demo applications persisted in `localStorage`.
- **Responsive layout:**
  - Mobile (`< 640px`): 1-column card stack
  - Tablet (`640px–1023px`): 2-column grid
  - Desktop (`>= 1024px`): 3-column grid

## Project Structure

```text
responsive-internship-board/
├── index.html
├── styles.css
├── app.js
├── data/
│   └── internships.json
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
└── README.md
```

## Run Locally

Because `app.js` fetches `data/internships.json`, run a quick local static server:

```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx serve .
```

Then open `http://localhost:8000`.

## Screenshots

| Desktop View | Mobile View |
| --- | --- |
| ![Desktop screenshot](screenshots/desktop.png) | ![Mobile screenshot](screenshots/mobile.png) |

## How to Run on GitHub Pages

1. Go to **Repository → Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
3. Your live preview URL will be available at https://muthu2007890-cell.github.io/k/.
