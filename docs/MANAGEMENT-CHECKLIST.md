# Opal Coffee website: management checklist

## Live and confirmed

* Business name **Opal Coffee Limited**. Phone & WhatsApp **0712 644 444**
* Address shown: **Astrol Petrol Station, along Ngong Road, Nairobi, Kenya** (see item 1)
* Hours: **daily 6:00 AM – 10:00 PM** (Africa/Nairobi), with a live "Open now / Closed" indicator
* Official **Glovo** and **Bolt Food** store links (header ORDER ONLINE → /order, home, menu, footer)
* Weekly offers from the approved posters (docs/OFFERS.md)
* Full menu with prices (239 items) from the printed menu
* Original logo (from the poster PDF)

## Needs a decision or information

| # | Item | Why / where |
|---|---|---|
| 1 | **Confirm the address wording.** The website brief says "along Ngong Road, Nairobi"; the weekly-specials posters say "Ngong Town, First Floor". The website uses the brief's wording | `src/content/site.ts` → `location` |
| 2 | **End date for "This week's specials"** (Steak & Eggs, Chicken Breast & Eggs, Chicken Strips & Fries) | `src/content/offers.ts` |
| 3 | Do in-store offer prices also apply on Glovo / Bolt Food? (currently stated as "not confirmed") | `PLATFORM_NOTE` in offers.ts |
| 4 | **Venue photos as files** (booths, dining room, counter, window table, terrace) | docs/PHOTOS.md |
| 5 | Permission from the guest pictured working in the dining room, if that photo is to be used | Meetings section |
| 6 | Cake photos, celebration photos; Sizzling Chicken / Sizzling Beef photos + approved offer details | docs/PHOTOS.md, docs/OFFERS.md |
| 7 | Email inbox for enquiries + Resend account (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) | Until set, enquiry forms honestly say email is off and hand the details to WhatsApp |
| 8 | Google Analytics 4 Measurement ID (optional) | docs/ANALYTICS.md |
| 9 | Holiday hours (if any differ) | `holidayHours` in site.ts |
| 10 | Amenities to advertise only once confirmed: Wi-Fi, charging, private room hire, decoration packages, live sports schedule | not currently claimed anywhere |
| 11 | Google review link, Instagram/Facebook/TikTok, business email | site.ts |
| 12 | Menu & price sign-off | docs/MENU-PRICE-CHECKLIST.md |

## Content approval

There is no public posting, commenting or uploading on the site (except a cake inspiration photo attached privately to a cake enquiry email). Offers, prices, hours and business details change only when authorised staff edit the content files (or ask the developer), and each change goes through a build before publishing.
