# Spotter Digital

These are static pages. Open either homepage directly in a browser. There is no build step.

## Homepage versions

- `100-calls.html` is the default, without video. The two meeting notifications open the original redacted booking messages. The narrowest layout shows one.
- `100-calls-vsl.html` uses a placeholder made from the co-founders’ portraits. The poster is intentionally inactive. When the film is ready, replace the contents of `figure.film` with the video embed. The alternate page is marked noindex and uses the main page as its canonical URL.
- `index.html` links to the default homepage for local static servers. The existing Vercel routes for `/` and `/100-calls` still point to `100-calls.html`.

Both pages use the same offer and sections after the hero. Keep edits to those sections in sync. Links from the video version add `?vsl` to the results and calculator URLs so the navigation returns to the correct page.

## Shared pages

- `results.html` includes six groups of existing images, each with a shareable link. All groups remain visible without JavaScript. The viewer opens original redacted images, with zoom, next and previous controls, and keyboard navigation.
- `roi-calculator.html` projects the lifetime value of clients won in one quarter. Its starting inputs are illustrative. Excluded meetings are subtracted before calculating sales and costs. Enter a cost per qualified call to see net ROI.
- `assets/spotter/site.css` and `assets/spotter/site.js` supply the shared styles and behavior. The calculator logic is in `assets/spotter/calculator.js`.
- Both homepages use the existing Spotter strategy calendar. The link in `#book` supplies the embed URL and remains available if Calendly fails to load.

## Content and assets

Use only redacted images in `assets/proof/` and `assets/results/`. Follow the privacy and quotation rules in `assets/proof/README.md`. Preserve the original wording and figures, including the distinction between booked meetings and qualified meetings held.

The active design uses Spotter’s existing mark and founder photos. The locally hosted Inter font has its license in `assets/spotter/fonts/`. The skyline and the still behind the video poster use photographs from [Pexels](https://www.pexels.com/license/) and [Unsplash](https://unsplash.com/license).

- [City in fog](https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg), [sky](https://images.pexels.com/photos/912110/pexels-photo-912110.jpeg), and [Chicago skyline](https://images.unsplash.com/photo-1477959858617-67f85cf4f1df)
- [Office background](https://images.unsplash.com/photo-1497366754035-f200968a6e72)

## Historical material

`old.html` remains at `/old`. The legacy homepage, process explorations, and older brand kit are reference material.
