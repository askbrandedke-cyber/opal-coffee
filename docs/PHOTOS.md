# Opal Coffee photographs: asset management

Only Opal's own photographs go on the website. No stock images, and no AI-generated food or venues.

## Where photos live

```
public/images/opal/
  branding/   logo (original file, never redrawn)
  interior/   booths, dining room, counter, window tables
  outdoor/    terrace
  meetings/   work sessions, conversations (with people's permission)
  food/       dish photos (e.g. weekly specials)
  offers/     offer photos (burger combos)
  coffee/     coffee & drinks
  cakes/      celebration cakes
  events/     celebrations hosted at Opal (with guests' permission)
assets/originals/   untouched originals, kept for re-processing
```

Older dish photos from the first build stay in `/images/menu`, `/images/photos`, `/images/cutouts`, `/images/stage`.

## The manifest: `src/content/assets.ts`

Each **slot** names one place on the site (e.g. `interior/counter` is used by the location section, About and Gallery). A slot is used automatically once `public/images/opal/<slot>.webp` exists and its size is in `src/content/image-dims.json`. Until then the section uses a documented fallback photo, so the live site never shows a broken image or an empty placeholder.

| Slot | Status |
|---|---|
| branding/logo | ✅ from the weekly-specials poster PDF (transparent PNG/WebP). A higher-resolution original (SVG) is welcome |
| food/steak-and-eggs, food/chicken-breast-and-eggs, food/chicken-strips-and-fries | ✅ from the posters |
| offers/beef-cheese-burger-combo, offers/chicken-cheese-burger-combo | ✅ from the posters (the original photos, not the poster artwork) |
| interior/booths, interior/dining-room, interior/counter, interior/window-table, outdoor/terrace | ⏳ photos were shared in chat; **send them as files** |
| meetings/work-session | ⏳ photo shows a recognisable guest; needs his permission before use |
| food/sizzling-chicken, food/sizzling-beef | ⏳ not yet supplied |
| cakes/celebration-cake, events/celebration | ⏳ not yet supplied |

## Adding photos

1. Inspect each photo. Publish only sharp, natural, on-brand images, and only with permission from anyone recognisable.
2. Light corrections only (brightness, white balance, contrast, gentle sharpening, cropping). Never regenerate or replace food or furniture.
3. Keep the original in `assets/originals/`. Export WebP (~1600–2000px long side) to the slot path, e.g. `public/images/opal/interior/counter.webp`.
4. Add `"/images/opal/interior/counter.webp": [width, height]` to `src/content/image-dims.json`.
5. `npm run build`. The photo now appears in every section that uses the slot, plus the Gallery category ("Our Interior", "Outdoor Seating", …), which appears automatically.
