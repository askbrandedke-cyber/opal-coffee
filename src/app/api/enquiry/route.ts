import { EVENT_TYPES, WHERE, isCatering, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import { looksAutomated, mailConfigured, rateLimited, sendMail } from "@/lib/mail";

/**
 * POST /api/enquiry: event & outside-catering enquiries, emailed to Opal.
 * Answers 503 { code: "not_configured" } when email isn't set up, so the form
 * can offer WhatsApp with the same details instead of losing the enquiry.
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

  const str = (k: string, max = 200) => String(body[k] ?? "").slice(0, max);
  const input: EnquiryInput = {
    where: str("where"), name: str("name"), phone: str("phone"), email: str("email"),
    eventType: str("eventType"), date: str("date", 10), location: str("location"), guests: str("guests", 6),
    requirements: str("requirements", 2000), message: str("message", 2000),
  };
  // Nairobi date, so "today" matches what the visitor sees.
  const today = new Date(Date.now() + 3 * 3600_000).toISOString().slice(0, 10);
  const errors = validateEnquiry(input, today);
  if (Object.keys(errors).length) return Response.json({ code: "invalid", errors }, { status: 422 });
  if (rateLimited(req)) return Response.json({ code: "rate_limited" }, { status: 429 });
  if (!mailConfigured()) return Response.json({ code: "not_configured" }, { status: 503 });

  const catering = isCatering(input.where);
  const ok = await sendMail({
    subject: `${catering ? "Catering" : "Event"} enquiry: ${input.eventType}, ${input.date}, ${input.guests} guests (${input.name})`,
    rows: [
      ["Type", catering ? WHERE[1] : WHERE[0]],
      ["Name", input.name],
      ["Phone", input.phone],
      ["Email", input.email || "(not given)"],
      ["Event", EVENT_TYPES.includes(input.eventType as (typeof EVENT_TYPES)[number]) ? input.eventType : "Other"],
      ["Date", input.date],
      ["Location", catering ? input.location : "At Opal Coffee"],
      ["Guests", input.guests],
      ["Requirements", input.requirements || "(none)"],
    ],
    message: input.message,
    replyTo: input.email || undefined,
  });
  return ok ? Response.json({ ok: true }) : Response.json({ code: "send_failed" }, { status: 502 });
}
