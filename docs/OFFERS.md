# Managing weekly offers

All offers live in **`src/content/offers.ts`**, one entry per offer. The website reads that file only, so no design or component changes are needed.

## Add or change an offer

Copy an existing entry and edit:

| Field | Example | Notes |
|---|---|---|
| `id` | `"friday-wings"` | Unique, lowercase-with-dashes |
| `name` | `"Wings Friday"` | As approved on the poster |
| `description` | `"6 BBQ wings with fries and a soda."` | One or two sentences |
| `price` | `750` | KSh, a number |
| `originalPrice` | `900` | Optional, only if management approves showing a "was" price |
| `image` | `assetOrNull("food/sizzling-chicken")` | An Opal photo slot (see docs/PHOTOS.md) or `null` |
| `days` | `["Friday"]` | `[]` = every day. Weekly offers show "Available every Friday" on other days and "Available today" on the day |
| `start` / `end` | `"2026-12-01"` / `"2026-12-31"` | Inclusive, Nairobi date. `null` = open-ended |
| `featured` | `true` | Shown on the home page (first 4) |
| `active` | `false` | Hides the offer without deleting it |
| `terms` | `PLATFORM_NOTE` | Small print. The default says the in-store price isn't confirmed for Glovo/Bolt Food |
| `campaign` | `"Make Mondays delicious."` | Groups offers under a heading on /offers |
| `badge` | `"This week's special"` | Optional label instead of the automatic one |
| `menuItemId` | `"cheese-burger"` | Optional link to the dish on the menu |

Expired (`end` in the past) and inactive offers disappear automatically, in Africa/Nairobi time, without a rebuild.

## Current offers (from "Opal Coffee weekly specials 2.pdf")

* **Every Monday:** Chicken Cheese Burger Combo KSh 950 · Cheese Burger Combo KSh 950 ("Make Mondays delicious.")
* **This week's specials:** Steak & Eggs KSh 880 · Chicken Breast & Eggs KSh 900 · Chicken Strips & Fries KSh 640
  The poster gives no end date. **Set `end`** (or `active: false`) when the specials change.

Sizzling Chicken and Sizzling Beef are not listed as offers until approved prices and days are supplied.
