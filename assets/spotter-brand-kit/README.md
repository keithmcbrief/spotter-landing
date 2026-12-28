# Spotter Digital brand kit (v4, 2026-12-23)

`spotter.css` styles every page on the site and `spotter.js` runs them. `index.html` in this folder shows the colors, type and parts. Change a value in `spotter.css` and nowhere else.

## The idea

Yuri asked for a site that feels like a real, authoritative B2B company, with anevo.com and leadgen.io as the two best in the niche (2026-12-23). What makes those two work is not a style. They show the product, the proof and the process in plain sight, in one tight system. v4 does that with what Spotter has:

- White pages, deep navy ink, one accent. Big plain headings that say the actual thing.
- One solid cobalt plane that runs to the right edge of the screen and holds what we make: the reply, the phone call, the calendar, the numbers. It is the one signature. Do not add a second one.
- Real messages as proof, in rows and tables you can check, not in a moving wall.
- Headings in two tones: the point in ink, the rest in grey.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#0b1228` | Text |
| `--navy` / `--navy-2` / `--navy-line` | `#0a1433` / `#13204c` / `#2c3a68` | Dark sections, panels on them, lines on them |
| `--cobalt` / `--cobalt-deep` | `#2145f5` / `#1733c9` | Buttons, links, the plane / hover |
| `--cobalt-tint` / `--sky` | `#dfe6ff` / `#eff3ff` | Chips, calendar entries / the "after" side of a before and after |
| `--mist` | `#f5f7fb` | Every other section ground |
| `--line` / `--line-2` | `#dfe5f0` / `#c6cfe1` | Lines |
| `--slate` / `--tone` | `#4a5570` / `#65718f` | Body text / the grey half of a heading |
| `--green` / `--green-tint` | `#0a7f52` / `#e2f5eb` | Check marks inside panels only |
| `--on-navy` / `--on-cobalt` | `#b9c4e2` / `#dbe3ff` | Body text on navy / on cobalt |

Every text pair meets 4.5:1. No gradients. No second accent.

## Type

Libre Franklin from Google Fonts (400 to 700, SIL OFL). One family for everything. Headings are 700, tight (-.033em), sentence case. Body is 400 at 1.0625rem. Numbers that change use `.num` so they do not jump. All sizes are in rem and the root grows from 16px to 21px on wide screens, so the whole site scales together.

## Layout

- `.wrap` is 77.5rem wide. `.band` gives a section its space. Grounds alternate white, `.mist`, `.on-navy`.
- `.split` puts `.copy` on the left and the cobalt `.plane` on the right, out to the edge of the screen. The home hero, the walkthrough, the small calculator, the results hero and the ROI page all use it.
- Breakpoints: 1000px (menu, columns, step tabs), 640px (phones). The hero calendar uses container queries.

## Parts

| Part | Classes | Notes |
| --- | --- | --- |
| Button | `.btn`, `.btn-line`, `.btn-white`, `.btn-s` | One filled button per section. White on navy and on the plane |
| Link | `.link` | With the arrow icon |
| Heading block | `.head`, `.head-row`, `.lead`, `.tone` | `.head-row` puts a button or filter on the right |
| Client quotes | `.says`, `.outcomes`, `.voices`, `.chat` | Copied exactly from the screenshot they link to |
| Before and after | `.pairs`, `.pair`, `.was`, `.now`, `.peek` | What the owner said before us and after us |
| Booked calls | `.ledger`, `.row`, `.viewer`, `.pane` | A row shows its message next to the list. On phones it opens large |
| Five steps | `.tour`, `.walk`, `.txt`, `.view` | Tabs on wide screens, one open at a time on phones, all open without JavaScript |
| Mock panel | `.ui`, `.ui-navy`, `.tag`, `.chips`, `.list`, `.talk`, `.slot`, `.brief` | Always carries the Example tag. Never a result number, a client name or a person's name (the founders are fine) |
| Plan | `.plan` | What we do and what you do, step by step |
| Guarantee | `.meter`, `.counts`, `.tally`, `#held` | Drag to see what you pay for and what you get back |
| Comparison | `.cmp`, `.cmp-pick` | A real table. On phones you pick the column next to Spotter |
| Fit check | `.fit`, `.qs`, `.verdict` | Six questions. Nothing is saved or sent |
| Screenshots | `.shot`, `.box`, `.wall`, `.pic`, `.picks` | A `.shot` link opens in the `.box` dialog. Phones show the words under the picture |
| Calculator | `.field`, `.val`, `.chain`, `.later`, `.mini` | `.mini` carries the result on phones until you reach it |

## Voice

- Plain words, short sentences, sixth grade reading level. Every line says the actual thing we do or the client gets. No slogans.
- No small label above headings. No emojis. No em or en dashes.
- No proof we cannot source: no made-up logos, quotes or results. See `assets/proof/README.md`.
- The price is never on the site. It is discussed on the call.
- "Or you don't pay" means: you pay only for qualified calls that happen. No-shows do not count, and calls we miss are paid back.

## Logo

The mark is a disc cut by one slash, with the two halves slipped apart so they read as an S. Files are in `logo/v3/`, all vector, the wordmark is outlines (no font needed):

- `spotter-lockup.svg`, `spotter-lockup-white.svg`: mark and the name "Spotter" in Geist 700.
- `spotter-mark.svg`, `spotter-mark-white.svg`: the mark alone.
- `spotter-icon.svg`: the mark in white on a navy tile, for favicons and avatars.

On pages the logo is inline SVG inside `.logo`, so it takes the text color on light and dark. The full company name "Spotter Digital" stays in page titles and the footer line.

Do:

- Keep clear space of half the mark's height around the logo.
- Use the white lockup on navy.

Do not:

- Recolor the two halves differently, close the slash, stretch the mark, or set the name in another face.
- Use the mark smaller than 16px. Under 24px use `spotter-icon.svg`.

The concept came from an image model and was redrawn by hand as a vector. Before it goes on anything public beyond this site, check it is not close to an existing company's mark.

The files are built by a script (Geist outlines through fontTools, favicons through Pillow); it is not in the repo. Ask for it if the logo needs to change.

## Favicon and share image

`favicon/v3/` holds the icon at 16, 32, 48, 180, 192 and 512px. `social/spotter-share-1200x630.png` is the picture that shows when someone shares a link. It leaves the promise number out on purpose, so it does not go stale.

## History

- v2, 2026-11-11. v3, 2026-11-12: navy and cobalt, Geist. 2026-11-17: Spotter green, square corners. 2026-11-23: Sharp Editorial Green.
- v4, 2026-12-23: this one. Back to navy and cobalt, new type, new parts.
