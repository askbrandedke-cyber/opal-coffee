import { PHOTO_MAX_BYTES, PHOTO_TYPES, SERVICES, emptyEnquiry, enquiryRows, isService, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import { looksAutomated, mailConfigured, rateLimited, sendMail } from "@/lib/mail";

/**
 * POST /api/enquiry: every service enquiry (catering, birthday, baby shower,
 * event, custom cake, meeting), validated again here and emailed to Opal.
 * 503 { code: "not_configured" } when email isn't set up, so the form offers
 * WhatsApp with the same details. It never reports success it didn't achieve.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ code: "bad_request" }, { status: 400 });
  }
  const bot = looksAutomated(body);
  if (bot === "honeypot") return Response.json({ ok: true });
  if (bot) return Response.json({ code: bot }, { status: 400 });

  const service = String(body.service ?? "");
  if (!isService(service)) return Response.json({ code: "invalid", errors: { service: "Unknown enquiry type." } }, { status: 422 });
  const base = emptyEnquiry(service);
  const input = Object.fromEntries(
    (Object.keys(base) as (keyof EnquiryInput)[]).map((k) => [k, String(body[k] ?? "").slice(0, k === "date" ? 10 : k === "time" ? 5 : 1600)]),
  ) as EnquiryInput;
  input.service = service;

  const errors = validateEnquiry(input);

  // Optional cake inspiration photo: data URL, jpeg/png/webp, ≤ 3 MB.
  let attachment: { filename: string; content: string } | undefined;
  const photo = typeof body.photo === "string" ? body.photo : "";
  if (photo) {
    const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(photo);
    const bytes = m ? Math.floor((m[2].length * 3) / 4) : 0;
    if (service !== "cake" || !m || !PHOTO_TYPES.includes(m[1])) errors.photo = "Please attach a JPG, PNG or WebP image.";
    else if (bytes > PHOTO_MAX_BYTES) errors.photo = "Please choose an image under 3 MB.";
    else attachment = { filename: `cake-inspiration.${m[1].split("/")[1].replace("jpeg", "jpg")}`, content: m[2] };
  }

  if (Object.keys(errors).length) return Response.json({ code: "invalid", errors }, { status: 422 });
  if (rateLimited(req)) return Response.json({ code: "rate_limited" }, { status: 429 });
  if (!mailConfigured()) return Response.json({ code: "not_configured" }, { status: 503 });

  const when = input.date + (input.time ? ` ${input.time}` : "");
  const ok = await sendMail({
    subject: `${SERVICES[service].label} enquiry: ${when} (${input.name})`,
    rows: enquiryRows(input),
    message: attachment ? "A cake inspiration photo is attached." : undefined,
    replyTo: input.email || undefined,
    attachments: attachment ? [attachment] : undefined,
  });
  return ok ? Response.json({ ok: true }) : Response.json({ code: "send_failed" }, { status: 502 });
}
