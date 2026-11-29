import { validateContact, type ContactInput } from "@/lib/contact";
import { looksAutomated, mailConfigured, rateLimited, sendMail } from "@/lib/mail";

/**
 * POST /api/contact: sends the message to Opal by email (see lib/mail.ts).
 * Without email settings it answers 503 { code: "not_configured" } and the form
 * says so honestly, offering WhatsApp instead. Nothing is silently discarded.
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

  const input: ContactInput = {
    name: String(body.name ?? "").slice(0, 200),
    contact: String(body.contact ?? "").slice(0, 200),
    subject: String(body.subject ?? ""),
    message: String(body.message ?? "").slice(0, 4000),
  };
  const errors = validateContact(input);
  if (Object.keys(errors).length) return Response.json({ code: "invalid", errors }, { status: 422 });
  if (rateLimited(req)) return Response.json({ code: "rate_limited" }, { status: 429 });
  if (!mailConfigured()) return Response.json({ code: "not_configured" }, { status: 503 });

  const ok = await sendMail({
    subject: `Website: ${input.subject} from ${input.name}`,
    rows: [["Name", input.name], ["Contact", input.contact], ["Subject", input.subject]],
    message: input.message,
    replyTo: input.contact.includes("@") ? input.contact : undefined,
  });
  return ok ? Response.json({ ok: true }) : Response.json({ code: "send_failed" }, { status: 502 });
}
