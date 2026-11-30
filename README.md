# Project Assure — Risk Management Academy

An interactive learning & simulation platform that teaches Risk Management from
absolute beginner to professional, built on Project Assure's plain‑English guide
to the **PMI Standard for Risk Management in Portfolios, Programs, and Projects**.

Brand‑aligned to [projectassure.in](https://projectassure.in/services/risk-management):
PA navy + cyan, Source Serif 4 / Inter typography, the PA 5×5 matrix and
likelihood scale.

## How to run

**Easiest:** double‑click `index.html` — it opens in Chrome, Edge or Firefox and
runs fully (progress saves to your browser on this device).

**Best (recommended):** serve it locally so everything loads cleanly:

```powershell
py -3 -m http.server 8099
```

Then open <http://127.0.0.1:8099/index.html>.

> No build step, no dependencies. Plain HTML/CSS/JS. Fonts load from Google Fonts
> when you are online (a system fallback is used offline).

## What's in this release

The first release completes **Beginner Level 1 in full** and frames the rest of
the journey honestly (per the product brief — foundations first).

| Section | Status |
|---|---|
| **Dashboard** | Live — progress, next activity, level ring, four‑level map |
| **Learning Path** | Four levels; sequential unlock; L1 full, L2–L4 real previews, locked by prerequisite |
| **Fundamentals** | Live quick‑reference (language of risk, 5×5 matrix, 7 steps, 4 levels) |
| **Lessons (Level 1 ×7)** | Full 7‑part structure + interactive knowledge check + graded quiz |
| **Practical Exercises** | 8 scenario exercises (procurement, budget, schedule, HSE, design, supplier, regulatory, quality) |
| **Simulation Centre** | Beginner org simulation — read updates → spot risks → score on 5×5 → decide with consequences |
| **Documentation Centre** | 10 documents; Risk Register & Identification Sheet are fillable with examples |
| **Progress & Assessment** | Per‑level progress, honest readiness read (strengths / needs practice) |
| **Reference Library** | Chapter map linked to lessons, searchable glossary, open your own PDF in‑app |
| **Learning Assistant** | Content‑aware guide (glossary + lessons), level‑adaptive, honest that it is not a live AI model |

## Honesty notes (by design)

- The Learning Assistant answers from the bundled guide material only; it clearly
  states it is **not a live AI language model** (no external AI is configured).
- The Reference Library shows your PDF in‑browser but does **not** auto‑extract or
  invent content attributed to the PDF.
- Levels 2–4 show the real roadmap and authentic previews; full interactive
  lessons for them are the next build — nothing pretends to be more than it is.

## Project structure

```
index.html          App shell (sidebar, assistant, mounts)
css/styles.css      Design system (PA brand tokens, responsive, a11y)
js/icons.js         Inline SVG icon set
js/data.js          All content (lessons, glossary, exercises, docs, simulation)
js/state.js         Progress state + localStorage persistence
js/ui.js            Shared helpers (toast, modal, 5×5 matrix, bands)
js/assistant.js     Learning Assistant engine + panel
js/views.js         All eight sections + lesson/exercise/document readers
js/app.js           Hash router, navigation, boot
assets/             PA logo + construction hero imagery
```

Source material: Project Assure · "Risk Management, Made Simple" (PMI Standard, 2019).
