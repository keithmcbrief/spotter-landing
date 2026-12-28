# Proof screenshots

These screenshots are from the chats we share with clients. The results gallery groups them by topic, and the homepage links directly to four client messages.

## Rules

- Built from the blurred set only. Names, companies, emails, phone numbers, websites and client faces are hidden in every source file. Never put an original here.
- No client or buyer name goes in the page text, the alt text or a file name.
- Every figure and quote on the page is copied from its screenshot. Do not round up, total or reword them.
- Two screenshots are left out until Yuri decides if their wording can show: the one about astrology learners and the one about jackets on TikTok Shop (2026-11-19).

## Files

- `<name>.webp` is the full screenshot with stray edges cropped. The gallery and image viewer use this version.
- `<name>-card.webp` is a fixed-height version made for the previous scrolling layout.

The gallery in `results.html` includes 26 images from this folder. Four client messages also appear in `100-calls.html#proof`. The other images show 17 bookings and five weekly reports. Keep `weekly-9520.webp` unpublished. Additional quote cards and feedback come from `assets/results/`.

## Rebuild

`tools/build_proof_assets.py` makes every file here from the blurred screenshots. The crop boxes, the scale of each picture and the row heights are at the top of the script.

```bash
python3 tools/build_proof_assets.py /path/to/meeting-screenshots/blurred assets/proof
```

The script prints each image’s width and height. To add an approved screenshot, blur it first, add an entry to `SHOTS` and rebuild. Add a link with `data-message` in the appropriate section of `results.html`. Include the image dimensions and alt text that names no one. If a featured message changes, update the matching quote and description on the homepage too.
