# Chital BD — চিত্রা হরিণ Field Guide

Offline bilingual (EN/বাংলা) field guide to the chital / spotted deer (*Axis axis*,
চিত্রা হরিণ) of Bangladesh: the Sundarbans herds, introduced coastal populations,
survey numbers shown with their sources, and how to tell a chital from a barking deer.

**Live:** https://fahad3235.github.io/chital-bd/
**Factory run:** #670 (2026-12-18, 11:00 Asia/Dhaka slot)

## Problem

The chital is the deer most visitors actually see in the Sundarbans, yet its story —
once found across Bangladesh's forests, now confined mainly to the Sundarbans with a
few introduced coastal populations — is scattered across assessments and news reports
whose headline numbers differ. This app gathers the sourced facts in one offline page
and shows conflicting survey figures side by side with attribution instead of merging
them into a single invented number.

## Features

- **Guide** — 8 source-labelled facts (range, status, size/antlers, diet, breeding),
  EN/বাংলা toggle persisted in `localStorage`, Bengali digits in Bangla mode.
- **Places** — 8 searchable places: current range, Forest Department introductions
  (Nijhum Dweep, Char Kukri Mukri, Hatia/Jahajmara) and historical range.
- **Surveys** — 2004 baseline (~83,000) and both December 2023 figures
  (136,604 IUCN-reported; 140,357 Forest Department-reported) with a compare tool,
  plus a clearly-labelled assumption-based herd estimator (your density, not a
  published figure).
- **ID Helper** — 6 clues to tell chital from barking deer (মায়া হরিণ).
- **Sighting Log** — place/date/sign type/count with validation (no future dates,
  count 1–500), stored only in your browser.
- **Quiz** — 8 bilingual questions, best score saved.
- **Data** — validated JSON export/import of your log; typed-DELETE erase.
- Fully offline, zero network requests, responsive down to 390px.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend.
Pure logic lives in `js/core.js` (shared by the browser app and the Node tests);
DOM wiring in `js/app.js`.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install & run

```bash
git clone https://github.com/fahad3235/chital-bd.git
cd chital-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 38 unit tests over js/core.js
node tests/smoke.mjs      # 30 headless-Chrome checks @1280px and @390px
```

The smoke test needs a Playwright-cached Chromium headless shell
(`~/.cache/ms-playwright/chromium_headless_shell-*`). See `TEST_RESULTS.md`.

## Deployment

Static site — GitHub Pages from `main` root. Any static host works; there are no
environment variables and no secrets.

## Sources

- IUCN Red List, *Axis axis* assessment (2015) — Least Concern; Bangladesh range
  now only the Sundarbans plus introduced coastal sub-populations.
- IUCN Bangladesh, *Red List of Bangladesh Vol. 2: Mammals* (2015) — national
  Least Concern, population then >100,000; introduced sites listed.
- December 2023 Sundarbans survey: 136,604 (IUCN figure, reported bdnews24,
  Feb 2025) vs 140,357 (Forest Department figure, reported BSS/Dhaka Tribune,
  Dec 2023); 2004 baseline ~83,000. Both 2023 numbers are shown with sources
  because they differ.
- Wilson & Mittermeier (eds.), *Handbook of the Mammals of the World Vol. 2:
  Hoofed Mammals* (2011) — size, antlers, diet (incl. Sundarbans crab-feeding),
  breeding.

## Limitations

- Educational guide, not a wildlife-management tool. The herd estimator uses a
  density **you** supply; it is not a published density and must not be quoted
  as a population estimate.
- Survey figures are as reported by the cited outlets; methods differ between
  surveys, so growth percentages are arithmetic on reported numbers, not a
  statistical trend.
- Sighting log is local to one browser; use Data export for backups.

## Status

PUBLISHED_AND_VERIFIED — run #670, tests 38/38 unit + 30/30 smoke.
