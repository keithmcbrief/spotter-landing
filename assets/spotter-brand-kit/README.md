# Spotter Digital brand kit (v4, 2026-12-22): The Spot

`spotter.css` is the one stylesheet and `spotter.js` the one script for the home page (`/100-calls.html`, served at `/`), `results.html` and `roi-calculator.html`. `index.html` in this folder shows the colors, type and parts. `old.html` still carries the v1 styles inline.

## The idea

One dot is one qualified call that happened. The logo is a disc, the name is Spotter, and the thing we sell is a calendar full of held calls, so every picture on the site is made of dots:

- **Hero:** the calendar that fills up, one dot per call, with two weeks of setup first.
- **Problem:** the same calendar, four times, mostly empty.
- **How it works:** a market with the reachable buyers picked out; the step counter.
- **Guarantee:** drag to a count and see which calls are refunded.
- **Lists:** a solid dot is yes, a hollow ring is no.
- **Buttons:** the dot sits at the end and grows to fill the button on hover.

If a new page needs a picture, count something with dots before drawing anything else.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `--spot` | `#FF5A36` | The dot, the nav, and the loud ground (hero, step 3, booking) |
| `--ink` | `#06211F` | Text, primary button |
| `--night` | `#061A19` | Dark ground (proof, guarantee, footer) |
| `--green` | `#004F4D` | Spotter green, kept from v1. Second ground |
| `--pale` | `#E3EBE7` | Quiet ground |
| `--white` | `#FFFFFF` | Page ground |
| `--muted` | `#465B57` | Secondary text on white and pale |

- Text on spot is always ink, never white: white on spot is too weak to read at body size.
- Sections are flat fields of color, edge to edge: `.band` plus `.on-spot`, `.on-night`, `.on-green` or `.on-pale`. Each sets `--bg`, `--fg`, `--soft` and `--rule`; parts read those and no raw color.
- No gradients, shadows or tinted cards.

## Type

One family, Mona Sans (Google Fonts, SIL OFL), using its width axis. Headings are narrow and heavy (`font-stretch: 82%`, weight 750); body is normal width, weight 400. Nothing on the page is under 13px. No all caps, no mono labels, no small label above a heading.

```html
<link href="https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,200..900&display=swap" rel="stylesheet">
```

Do not turn on tabular numerals: this face swaps in slashed zeros.

## Motion

The hero dots land once, in order. The proof rows drift and stop under the pointer or off screen. The three steps slide over each other on tall desktop screens. All of it is off under `prefers-reduced-motion`. Text never waits for a scroll to appear.

## Voice

- First person plural, plain words, specific numbers. Short sentences.
- No proof we cannot source: no client logos, testimonials, case studies or result numbers unless `offer/current_offer.md` in the business repo approves the claim. One exception, approved by Yuri on 2026-11-19: the proof section shows real screenshots from client chats with every name hidden. Its figures and quotes are copied from those screenshots and from nowhere else, and it names no client and no buyer. See `assets/proof/README.md`.
- The page states the promise, "We'll book you 100 sales calls with decision makers in your market. In 90 days, or you don't pay.", and nothing about how that is settled. Terms, price and payment are explained on the call, not on the site (Yuri, 2026-11-11).
- The promise number and the 90 days are written in four places only: the `title`, the meta description, `og:title` and the `h1`. The guarantee line ("In 90 days, or you don't pay.") sits under the `h1` as `.promise`, so the 90 days is written there and not in the `h1`. Everywhere else the page says "the number", so a change to the promise is a four-line edit. The dot pictures read the number from `#promise` in the `h1`, so they follow by themselves. The hero calendar is drawn as 13 weeks, which is the 90 days; if the 90 days change, change `WEEKS` in `spotter.js`.
- Below the hero, every line says the actual thing we do or the actual thing the client gets. Short sentences, common words, one idea per sentence. No clever headings, no slogans. Sixth grade reading level or lower (Yuri, 2026-11-11). The banned word list is in the business repo: `skills/spotter/cold-email-generator/references/WRITING_RULES.md`, Style.
- No emojis. No em dashes or en dashes.

## Logo

The mark is a disc cut by one slash, with the two halves slipped apart so they read as an S. The shape is unchanged from v3; the wordmark is outlines, so no font is needed.

- `logo/v3/`: lockup and mark, vector. On pages the lockup is inline SVG and takes the text color.
- `logo/v4/spotter-icon.svg` and `favicon/v4/`: the mark in ink on a spot tile.
- `social/spotter-share-1200x630.png`: the link preview. It leaves the promise number out on purpose.

Keep clear space of half the mark's height. Do not color the halves differently, close the slash, stretch the mark, or set the name in another face. Before the mark goes on anything public beyond this site, check it is not close to an existing company's mark.
