# Test results — chital-bd (run #670, 2026-12-18)

- Unit: `node tests/run-tests.js` → **38/38 passed**
  (data shape/bilingual, both 2023 survey figures present, growth 2004→2023
  +53,604 / +64.6%, estimator + validation errors, search/filter counts,
  quiz scoring, log validation incl. future-date rejection, import validation,
  Bengali digits).
- Smoke: `node tests/smoke.mjs` → **30/30 passed** (headless Chrome via raw CDP,
  file://, at 1280px and 390px): title, 7 tabs, 8 fact cards, both 2023 figures
  visible, no horizontal overflow, 8 places, search narrows to 1, growth
  +53,604, estimator 100, empty log rejected, log entry added, 24 quiz options,
  বাংলা toggle, 0 page errors, 0 network requests at both widths.
- No repairs needed.
