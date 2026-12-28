# Spotter Digital landing site

Static site, no build step. Deployed by Vercel from GitHub: `main` is production, other branches get preview deployments unless switched off in `vercel.json`.

## Pages
- `old.html` (served at `/old`, noindex): the previous root page, v1 design and the performance-basis offer. Moved from `index.html` on 2026-11-17.
- `100-calls.html` (served at `/` and at `/100-calls`; there is no `index.html`, so `vercel.json` rewrites `/` to it): the home page without a video.
- `100-calls-vsl.html` (noindex): the same home page with a video spot at the top. Everything below the hero is identical, so change a section in both files until one is picked.
- `results.html` (served at `/results`): client messages sorted by the questions a buyer has, then all 26 screenshots with a filter.
- `roi-calculator.html`: the ROI calculator. The math is in `spotter.js` under "ROI calculator". It is linked from the menu on every page.

The promise number and the 90 days are written only in the `title`, the meta description, `og:title`, the `h1` and the line next to it. The sliders read the number from `#promise` in the `h1`.

## Add the video
Put the Wistia media id in `data-wistia` on `#vsl` in `100-calls-vsl.html`. The picture stays until an id is there.

## Pick one home page
1. To keep the video version, save `100-calls-vsl.html` over `100-calls.html` and remove its `noindex` line.
2. Delete `100-calls-vsl.html`, the `data-home` attribute on `body`, and the "Two home pages" block at the top of `spotter.js`.

## Brand kit
- `assets/spotter-brand-kit/spotter.css`: the one stylesheet for every page. Colors and sizes are at the top.
- `assets/spotter-brand-kit/spotter.js`: the one script. No libraries.
- `assets/spotter-brand-kit/README.md`: the written rules.
- `assets/spotter-brand-kit/index.html`: colors, type and parts on one page.
- `assets/spotter-brand-kit/logo`, `social`, `favicon`: logo files, share image, icons.

## Booking
Every button goes to `#book`, where the Calendly inline widget sits (`calendly.com/spotterdigital/strategy`).

## Run locally
```bash
python3 -m http.server 8801
```

Then open `http://localhost:8801/100-calls.html`. Links to `/` only work on Vercel or with `npx vercel dev`, because they come from `vercel.json`.

## Old and reference only (not linked, not maintained)
- `index-legacy.html`: the "editorial teal" design from before v1.
- `process-option-3.html`, `process-option-4.html`: alternate "How it works" explorations for v1.
