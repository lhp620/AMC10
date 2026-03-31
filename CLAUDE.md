# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **pure static HTML5/CSS3/JS website** — no build tools, no frameworks, no npm. It is an AMC 10 math competition prep platform with 25 weeks of lectures and practice problems.

- **Run locally:** Open `index.html` directly in a browser, or serve with any HTTP server (e.g., `python -m http.server 8000`)
- **No build step, no install, no dependencies to manage**
- **Deployed to GitHub Pages** from the `main` branch

## Architecture

### Pages & Routing

Three HTML pages using URL parameters for dynamic content:
- `index.html` — Home dashboard (25-week grid, progress stats)
- `lecture.html?week=weekN` — Lecture viewer
- `practice.html?week=weekN` — Practice quiz

Pages read `?week=weekN` via `App.getParam('week')` and load from the content registry.

### JavaScript Modules

All JS uses the IIFE module pattern (`const Foo = (() => { ... })()`):

- `js/content.js` — `ContentRegistry`: merges all batch data, exposes `getAllWeeks()`, `getWeek(id)`, etc.
- `js/app.js` — `App`: shared utilities (progress CRUD, `localStorage`, KaTeX rendering, URL params, confetti)
- `js/practice.js` — `PracticeEngine`: quiz flow, answer checking, scoring, navigation

### Content Data

Content is split into 5 batch files (`data/batch1.js` through `data/batch5.js`), each appending to `window.AMC10_BATCHES`. Each week object has this shape:

```js
{
  id: "week1",
  week: 1,
  title: "Vieta's Formulas",
  icon: "📐",
  recap: "<h3>...</h3>...",   // HTML string with <span class="math">LaTeX</span>
  problems: [
    { id, difficulty, statement, answer, solution }  // difficulty: "easy"|"medium"|"hard"
  ],
  amcRefs: [ { year, contest, number, topic } ]
}
```

Each week has exactly 10 problems (3 easy, 4 medium, 3 hard).

### Progress Storage

Persisted in `localStorage['amc10_progress']` as JSON:
```json
{
  "week1": {
    "lectureRead": true,
    "problems": { "w1p1": "correct", "w1p2": "incorrect" },
    "completed": false,
    "score": 7
  }
}
```

Use `App.getProgress()`, `App.saveProgress(data)`, `App.getWeekProgress(weekId)` to access.

### Math Rendering

Use KaTeX (loaded from CDN). Wrap all LaTeX in `<span class="math">...</span>`. Escape backslashes in JS strings (e.g., `\\frac`, `\\sqrt`). Call `App.renderMath(container)` after injecting HTML with math.

### Styling

Single stylesheet `css/style.css` — dark glassmorphism design using CSS custom properties. All color/spacing/typography tokens are defined as `--variable-name` at the `:root` level.

## Adding Content

To add or modify week content, edit the appropriate batch file in `data/`. Weeks 1–5 are in `batch1.js`, 6–10 in `batch2.js`, etc. The `ContentRegistry` automatically picks up any changes to `window.AMC10_BATCHES`.
