# Analytics

Tracking is built in but **off until configured**, and runs only after a visitor clicks "Allow".

1. Create a Google Analytics 4 property and copy its Measurement ID (`G-XXXXXXX`).
2. In Vercel → Settings → Environment Variables add `NEXT_PUBLIC_GA_MEASUREMENT_ID`, then redeploy.
3. A small consent bar appears. GA loads only for visitors who accept.

Events (see `src/lib/analytics.ts`):

| Event | When | Notes |
|---|---|---|
| `order_link_click` (`platform`: glovo / bolt_food) | Click on a Glovo or Bolt Food button | A click to the platform, **not** a confirmed order. Orders are only visible inside Glovo/Bolt partner dashboards |
| `whatsapp_click`, `phone_click`, `directions_click` | Any WhatsApp / call / Get Directions link | `context` says where on the site |
| `offer_view`, `offer_click` | An offer card is seen / its button used | `offer_id` |
| `enquiry_submit` (`service`, `result`) | Enquiry form sent | `result`: sent / not_configured / error |
| `enquiry_whatsapp` (`service`) | "Send on WhatsApp instead" | |

Services: catering, birthday, baby-shower, event, cake, meeting. Mark `enquiry_submit` with result `sent` as a conversion in GA4.
