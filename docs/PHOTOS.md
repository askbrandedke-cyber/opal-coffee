# Adding Opal Coffee photographs

Only Opal's own photographs go on the website: no stock images and no AI-generated food.

## 1. Send the originals

Send full-resolution originals (JPG/HEIC straight from the camera or phone). Don't use WhatsApp-compressed copies. For each photo, add a note of what is in it, and confirm that anyone who can be recognised (staff, guests) has agreed to appear.

## 2. What we're still looking for

| Gallery category | Needed | Also used on |
|---|---|---|
| Restaurant interior | Seating, counter, coffee bar, first-floor view | Home page, Our Story |
| Restaurant exterior | Entrance and signage at Astrol Petrol Station | Visit page |
| Staff & hospitality | The team at work (with permission) | Our Story |
| Events & celebrations | Birthdays, showers, meetings hosted at Opal (with guests' permission) | Events page cards |
| Behind the scenes | Kitchen, baking, latte art | Gallery |
| Food & meals / Coffee & beverages | Any dish on the menu without a photo (see `docs/MENU-PRICE-CHECKLIST.md`, items marked "no photo") | Menu page |

## 3. How a developer adds them

1. Check each photo: keep only sharp, well-lit, on-brand images. Not every upload has to be published.
2. Export to WebP, about 1600px on the long side (`scripts/process-images.py` does this). Never stretch or upscale.
3. Save it as `public/images/gallery/<category>/<name>.webp` (event photos go in `public/images/events/`).
4. Add its pixel size to `src/content/image-dims.json`.
5. Reference it:
   * Gallery: add a line in `src/content/gallery.ts` with a descriptive alt text.
   * Events: swap the `image` of the matching event in `src/content/events.ts`.
   * Menu: add `photo: m("name", "alt text")` to the item in `src/content/menu.ts`.
6. Run `npm run build` and check the page on a phone before deploying.
