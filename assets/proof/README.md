# Proof screenshots

The pictures behind the client quotes and the booked calls on the home page, and the full set on `results.html#all`. They are screenshots from the chats we share with clients: booked calls, weekly numbers and client replies.

## Rules

- Built from the blurred set only. Names, companies, emails, phone numbers, websites and client faces are hidden in every source file. Never put an original here.
- No client or buyer name goes in the page text, the alt text or a file name.
- Every figure and quote on the page is copied from its screenshot. Do not round up, total or reword them.
- Two screenshots are left out until Yuri decides if their wording can show: the one about astrology learners and the one about jackets on TikTok Shop (2026-11-19).

## Files

- `<name>.webp`: the screenshot at full size, with stray edges cropped. Every page uses this one.
- `<name>-card.webp`: the same picture centered on a canvas of one fixed height, filled with the screenshot's own background. No page uses these since the moving rows were removed (2026-12-23).

`results.html` shows 26 of them: 4 client messages, 17 booked calls and 5 weekly reports (`weekly-9520.webp` is in the folder but not shown). The set is laid out so every kind fills whole rows.

## Rebuild

`tools/build_proof_assets.py` makes every file here from the blurred screenshots. The crop boxes, the scale of each picture and the row heights are at the top of the script.

```bash
python3 tools/build_proof_assets.py /path/to/meeting-screenshots/blurred assets/proof
```

It prints the width and height of each file. Copy them into the `width` and `height` of the matching `img` tag if a picture changes size. To add a screenshot, blur it first, add a line to `SHOTS` in the script, run it, then add the `li` to `#wall` in `results.html` with alt text that names no one.
