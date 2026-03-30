# 🧮 AMC 10 Prep Website

An interactive, kid-friendly website to learn AMC 10 competition math — structured weekly mini-lectures followed by graded practice problems. No login required; progress is saved automatically in the browser.

---

## 📸 Screenshots

### Home Page — 25 Weekly Topics
![Home page showing hero section and stats](screenshots/home_hero.png)

### Weekly Topic Cards
![Grid of week cards with difficulty stars and progress tracking](screenshots/home_cards.png)

### Lecture Page — Math Typesetting with KaTeX
![Lecture page for Vieta's Formulas with sidebar navigation](screenshots/lecture_page.png)

### Practice Page — Interactive Problem Solving
![Practice page showing a problem with answer input and progress dots](screenshots/practice_page.png)

---

## ✨ Features

- **📖 Weekly Lectures** — Concise mini-lectures covering each knowledge point with beautifully typeset math (powered by KaTeX)
- **🎯 Graded Practice** — 10 problems per week, ranging ⭐ Easy → ⭐⭐ Medium → ⭐⭐⭐ AMC-Hard
- **💡 Solution Reveal** — Detailed step-by-step solutions for every problem
- **📊 Progress Tracking** — Answers and scores saved in browser localStorage; no login or server needed
- **↺ Per-Topic Reset** — Reset progress for any individual week with a single click
- **🎉 Confetti & Feedback** — Visual rewards when you score 70%+
- **📌 AMC References** — Real past AMC 10 problems linked for extra practice (via AoPS Wiki)
- **📅 Pacing Guide** — Suggested 6-day weekly study schedule
- **📱 Fully Responsive** — Works on desktop and mobile

---

## 📁 Project Structure

```
AMC10/
│
├── index.html              ← Home page — all weeks listed with progress
├── lecture.html            ← Lecture viewer (loads any week via ?week=weekN)
├── practice.html           ← Practice mode (loads any week via ?week=weekN)
│
├── css/
│   └── style.css           ← Complete design system (dark glassmorphism)
│
├── js/
│   ├── content.js          ← Content registry — merges all batch data files
│   ├── app.js              ← Core logic: progress, KaTeX rendering, utilities
│   └── practice.js         ← Practice engine: answer checking, scoring, results
│
├── data/
│   ├── batch1.js           ← Weeks 1–5
│   ├── batch2.js           ← Weeks 6–10
│   ├── batch3.js           ← Weeks 11–15
│   ├── batch4.js           ← Weeks 16–20
│   └── batch5.js           ← Weeks 21–25
│
├── screenshots/            ← README screenshots
│
└── AMC10_Problem_Sets_Batch*.md   ← Source markdown files
```

---

## 🚀 Getting Started

This is a **pure static website** — no build tools, no server, no dependencies to install.

1. Open the project folder in your file explorer
2. Double-click **`index.html`** to open it in your browser

> **Tip:** For the best experience, open via a local server (e.g., VS Code Live Server extension) to avoid any browser restrictions on local file access. But it works fine opened directly as a file too.

---

## 🐛 Feedback & Bug Reports

If you find any bugs, have suggestions, or want to view the source code, please visit the [GitHub Repository](https://github.com/lhp620/AMC10) or directly report them on the [Issues page](https://github.com/lhp620/AMC10/issues).

---

## 📚 Full Curriculum — 25 Weeks · 250 Problems

| Week | Topic | Batch |
|------|-------|-------|
| 1 | Vieta's Formulas | 1 |
| 2 | Modular Arithmetic | 1 |
| 3 | Inclusion-Exclusion & Complementary Counting | 1 |
| 4 | Stars and Bars & Casework | 1 |
| 5 | Circle Theorems & Power of a Point | 1 |
| 6 | Heron's Formula, Shoelace & Area Techniques | 2 |
| 7 | Floor/Ceiling Functions & Absolute Value | 2 |
| 8 | Simon's Favorite Factoring Trick & Logarithms | 2 |
| 9 | Divisor Formulas, Base Conversions & GCD/LCM | 2 |
| 10 | Geometric Probability & Expected Value | 2 |
| 11 | Pigeonhole Principle & Counting Meets Number Theory | 3 |
| 12 | Coordinate Geometry & Conditional Probability | 3 |
| 13 | Advanced Quadratics & Discriminant | 3 |
| 14 | Mass Points, Stewart's, Angle Bisector & Ptolemy's | 3 |
| 15 | 3D Geometry | 3 |
| 16 | Sequences & Recursion | 4 |
| 17 | Rates, Mixtures & AM-GM Inequality | 4 |
| 18 | Diophantine Equations & Parity | 4 |
| 19 | Recursive Counting, Bijections & Derangements | 4 |
| 20 | Advanced Circle & Polygon Geometry | 4 |
| 21 | Multi-Step Problem Solving | 5 |
| 22 | Advanced Number Theory (Fermat, Euler, CRT) | 5 |
| 23 | Functional Equations & Clever Substitutions | 5 |
| 24 | Hard Geometry Configurations | 5 |
| 25 | Test Strategy, Traps & Speed Techniques | 5 |

**Total: 25 weeks · 250 practice problems**

---

## 🔢 Math Notation Guide

Math is rendered using **KaTeX**. Wrap any formula in `<span class="math">...</span>` using LaTeX syntax:

| What you want | LaTeX to write |
|---|---|
| Fraction | `\frac{a}{b}` |
| Superscript | `x^2` or `x^{10}` |
| Subscript | `x_1` |
| Square root | `\sqrt{n}` |
| Sum | `\sum_{i=1}^{n}` |
| Binomial | `\binom{n}{k}` |
| Mod | `a \equiv b \pmod{n}` |
| Box (final answer) | `\boxed{42}` |
| Greek letters | `\alpha, \beta, \varphi` |

**Example:**
```html
<span class="math">r + s = -\frac{b}{a}</span>
```

> **Note:** Inside JavaScript template literals (data files), escape backslashes as `\\\\` (four backslashes become two in the string, which become one in HTML/KaTeX).

---

## 💾 Progress & Storage

- All progress is stored in **`localStorage`** under the key `amc10_progress`
- A lightweight session **cookie** (`amc10_session`) marks that the user has visited
- No data is ever sent to a server — everything stays in the browser
- Progress persists across sessions (until browser data is cleared)
- Use the **↺ Reset** button on any week card to clear that week's progress

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 (Vanilla) | Dark glassmorphism design system |
| JavaScript (Vanilla) | App logic, content registry, practice engine |
| [KaTeX](https://katex.org/) (CDN) | Math typesetting |
| [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts) | Typography |
| localStorage + Cookies | Progress persistence |

No build tools, no npm, no frameworks — open and edit any file directly.

---

## 🏆 Difficulty Legend

| Badge | Level | Description |
|---|---|---|
| ⭐ | Easy | Straightforward application of the formula |
| ⭐⭐ | Medium | Requires 1–2 creative steps |
| ⭐⭐⭐ | Hard | AMC 10 competition-level difficulty |

Each week contains **3 Easy + 4 Medium + 3 Hard** problems.

---

*Built for future math champions. Good luck! 🎉*
