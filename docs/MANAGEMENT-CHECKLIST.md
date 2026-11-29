# Opal Coffee website: information still needed from management

Everything below is editable in one place, so updating it needs no design work. Until each item is supplied, the website hides it or shows "to be confirmed". Nothing is invented.

| # | Item | Where it's edited | Website now shows |
|---|---|---|---|
| 1 | **Opening hours** (Monday–Sunday) | `src/content/site.ts` → `hours` | "To be confirmed" + "call or WhatsApp to check" |
| 2 | **Holiday hours** | `src/content/site.ts` → `holidayHours` | Nothing (hidden) |
| 3 | **Glovo store link** (official Opal Coffee page) | Vercel env `NEXT_PUBLIC_GLOVO_URL` | Glovo button hidden |
| 4 | **Bolt Food store link** | Vercel env `NEXT_PUBLIC_BOLT_FOOD_URL` | Bolt Food button hidden |
| 5 | **Google review link** (Google Business Profile → "Ask for reviews") | Vercel env `NEXT_PUBLIC_GOOGLE_REVIEW_URL` | "Share your feedback" via WhatsApp only |
| 6 | **Verified customer reviews** (quote, name as published, source; with permission) | `src/content/reviews.ts` | Invitation to leave feedback |
| 7 | **Special offers** (title, description, price, photo, start & end dates) | `src/content/offers.ts` | "Ask about today's specials" |
| 8 | **Signature dishes**: confirm or change | `src/content/menu.ts` → `signatureIds` | Opal Breakfast, Opal Breakfast Combo, Chicken & Mushroom pizza, Opal Supreme pizza (the printed menu's "Signature" items) |
| 9 | **Menu & prices sign-off** | `docs/MENU-PRICE-CHECKLIST.md` | Prices exactly as on the printed menu |
| 10 | **Email inbox for website forms** + Resend account | Vercel env `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Forms validate, then honestly say email isn't switched on and offer WhatsApp with the details prefilled |
| 11 | **Business email** to publish | `src/content/site.ts` → `email` | Hidden |
| 12 | **Instagram / Facebook / TikTok links** | `src/content/site.ts` | Hidden |
| 13 | **Founding year, founder/team story** | `src/app/story/page.tsx` → `FOUNDED`, `CHAPTERS` | Story told without dates or names |
| 14 | **Map pin check**: confirm the pin from plus code 6GCRMM26+674 is the entrance | `src/content/site.ts` → `location` | Directions to those coordinates |
| 15 | **Photographs** (interior, exterior, team, events, behind the scenes) | see `docs/PHOTOS.md` | "Photos coming soon" panels; events use Opal food photos |
| 16 | **Official logo file** (SVG or high-res PNG) | `src/components/brand/Brand.tsx` | A drawn version of the cup-and-bean mark |

## Already confirmed and live

* Business name **Opal Coffee Limited**
* Address **Astrol Petrol Station, First Floor, Ngong Town, Kajiado County, Kenya**
* Phone & WhatsApp **0712 644 444** (wa.me/254712644444)
* Full menu with prices (239 items), from Opal's printed menu

## Content approval

The website has no public posting, comments or uploads. Offers, reviews, announcements and business details change only when an authorised person edits the files above (or asks the developer to), and every change goes through a build before it's published.
