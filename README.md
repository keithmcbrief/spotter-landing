# Spotter Digital

The site is static HTML, CSS and JavaScript. It has no build step. Vercel serves the site from GitHub, with production on `main`.

## Run locally

Open `100-calls.html` directly, or run the local server and visit `http://localhost:8801/`.

```sh
python3 -m http.server 8801
```

## Public pages

- `100-calls.html` is the homepage. Vercel routes both `/` and `/100-calls` to it. `index.html` is a relative symlink for local static servers. Edit the homepage in one place.
- `results.html` is available at `/results`. The gallery has six topics. Each has a shareable fragment and links to the original redacted images. Without JavaScript, all topics remain visible.
- `roi-calculator.html` estimates quarterly calls, revenue and cost using the visitor’s assumptions. `assets/calculator.js` updates the projections in the browser. The starting values are examples.

## Design and content

- `assets/site.css` contains the shared palette, typography and responsive layouts. The site uses the v3 Spotter logo and icon, original coastal illustrations, and local copies of Newsreader and DM Sans. Font licenses are in `assets/fonts/`. Link previews use `assets/spotter-social.jpg`.
- `assets/site.js` handles navigation, the screenshot viewer, gallery topics and the embedded Calendly scheduler. The direct calendar link remains available if the embed is blocked. Keep both booking URLs in the homepage’s `#book` section in sync.
- Keep the qualified sales call promise consistent in the homepage headline and metadata. Confirm any changes to the guarantee, pricing language and qualification criteria with the founders. No sales video is available yet.
- The homepage features four client messages. The results gallery also includes the booked calls and weekly reports. Follow `assets/proof/README.md` before adding anything from a client chat.

## Earlier designs

`old.html` remains available at `/old` as the noindex version of the earlier offer. `index-legacy.html`, `process-option-3.html`, `process-option-4.html` and the v3 component examples under `assets/spotter-brand-kit/` are historical references.
