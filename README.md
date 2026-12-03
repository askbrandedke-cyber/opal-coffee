# Opal Coffee — website

A cinematic, mobile-first website for **Opal Coffee, Astrol Petrol Station, Ngong Road, Ngong, Kenya**.
Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Motion.

Pages: **Home · Menu · Weekly Offers · Order Online · Our Services · Events & Celebrations · Gallery · About Us · Visit · Contact**, plus sitemap, robots, social preview image and structured data.

**Management guides:** `docs/MANAGEMENT-CHECKLIST.md` (information still needed), `docs/OFFERS.md` (weekly offers), `docs/PHOTOS.md` (photo slots & assets), `docs/ANALYTICS.md` (tracking), `docs/MENU-PRICE-CHECKLIST.md` (sign-off for every menu item and price, regenerate with `npm run checklist`), `docs/PHOTOS.md` (adding photographs).

---

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in what you have
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Deploy (Vercel — recommended)

1. Push this folder to a GitHub repository.
2. In Vercel, **Add New → Project**, import the repository (framework is detected automatically).
3. Add the environment variables from `.env.example` under **Settings → Environment Variables**.
4. Deploy, then add your domain under **Settings → Domains** and set `NEXT_PUBLIC_SITE_URL` to it.

Any Node.js host that runs `npm run build && npm start` also works.

---

## Updating content (no design skills needed)

All business content lives in `src/content/`. Anything set to `null` is **unconfirmed and hidden automatically** — nothing is ever made up to fill the gap.

| What | File | Notes |
|---|---|---|
| Address, phone & WhatsApp (0712 644 444), email, socials | `src/content/site.ts` | Replace `null` with the real value |
| Opening hours & holiday hours | `src/content/site.ts` → `hours`, `holidayHours` | Per day: `{ open: "07:00", close: "21:00" }`, `"closed"`, or `null` (= to be confirmed). Every page reads this one setting |
| Weekly offers | `src/content/offers.ts` | See docs/OFFERS.md. Days, dates, featured/active; expired offers hide themselves (Nairobi time) |
| Photos (venue, offers, cakes, logo) | `src/content/assets.ts` + `public/images/opal/` | See docs/PHOTOS.md |
| Services, events & enquiry form | `src/app/services`, `src/app/events`, `src/lib/enquiry.ts` | One enquiry system for catering, birthdays, baby showers, events, cakes (24-hour rule) and meetings |
| Signature dishes | `src/content/menu.ts` → `signatureIds` | Management-selected only |
| Glovo / Bolt Food / Google review links | Vercel env vars (see `.env.example`) | Buttons stay hidden until set |
| Menu: 12 chapters, every item and price (KES) | `src/content/menu.ts` | Transcribed from Opal's printed menu. Edit a number to change a price; copy a line to add a dish. Sizes use `v("Name", [["Single", 250], ["Double", 300]])` |
| Home "Signature pours" slider | `src/content/showcase.ts` | |
| Gallery photos & captions | `src/content/gallery.ts` | |
| Guest reviews | `src/content/reviews.ts` | Only real, attributable reviews you have permission to publish. While empty, the section invites feedback instead |
| About Us copy | `src/app/about/page.tsx` | `CHAPTERS` array at the top (/story redirects here) |

### Adding photos

1. Put the image in `public/images/photos/` (table photos) or `public/images/cutouts/` (transparent PNG/WebP).
   Use `.webp` or `.jpg`, about 1600px on the longest side.
2. Add its size to `src/content/image-dims.json`, e.g. `"/images/photos/interior.webp": [1600, 1067]`.
3. Reference it in a content file: `photo("interior", "Describe what is in the photo")`.

**Venue photos (interior, exterior, team) are still needed.** Add them to `gallery.ts` with the category `"Our Space"` — that filter appears automatically once it has photos.

The original supplied photos were processed by a small script (backdrop removal for the branded-plate shots, WebP export). Ask your developer to re-run it for new studio shots.

### Brand

* Colours, fonts, easing and animation timings: `src/app/globals.css` (`@theme` block at the top).
* Logo motif, wordmark and the rotating "coffee orbit" type: `src/components/brand/Brand.tsx`.
  The motif is inspired by Opal's cup-and-bean logo; **swap in the official vector logo** when available.
* Icons: `src/components/brand/Icons.tsx`.

---

## Integrations & credentials

| Service | Needed for | Variables |
|---|---|---|
| Resend (email) | Contact form and event/catering enquiries | `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (sender on a domain verified in Resend) |
| WhatsApp | Ordering & enquiries everywhere (defaults to 254712644444) | `NEXT_PUBLIC_WHATSAPP_NUMBER` (optional override) |
| Glovo / Bolt Food | Delivery buttons | `NEXT_PUBLIC_GLOVO_URL`, `NEXT_PUBLIC_BOLT_FOOD_URL` |
| Google reviews | "Leave a Google review" button | `NEXT_PUBLIC_GOOGLE_REVIEW_URL` |
| Google Maps Embed API *(optional)* | Branded embed | `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` |

Without email credentials, the contact and enquiry forms validate input, then tell visitors honestly that email isn't switched on and offer WhatsApp with their details prefilled. They never pretend a message was sent.
Spam protection: hidden honeypot field, minimum fill time, per-IP rate limit.

## Location accuracy

Address: **Opal Coffee Limited, Astrol Petrol Station, First Floor, Ngong Town, Kajiado County, Kenya**. Directions use the exact coordinates decoded from plus code **6GCRMM26+674** (−1.3494875, 36.6607031), not a name search, so visitors can't be sent to a different Astrol station.

## Accessibility & performance notes

* Respects *reduced motion*: the intro is skipped and animations are disabled.
* Keyboard support throughout: skip link, focus traps in the mobile menu, lightbox and dialogs, and arrow keys in sliders and the lightbox.
* Every page is statically pre-rendered. Images are served as AVIF/WebP at responsive sizes and lazy-loaded below the fold.
* Fonts are self-hosted, and the Google map loads only when a visitor taps it.
