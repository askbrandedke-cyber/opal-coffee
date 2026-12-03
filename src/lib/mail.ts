/**
 * Server-only helpers shared by the contact and enquiry endpoints.
 * Email goes through Resend (https://resend.com) using:
 *   RESEND_API_KEY      server-only secret (never exposed to the browser)
 *   CONTACT_TO_EMAIL    Opal's inbox
 *   CONTACT_FROM_EMAIL  a sender on a domain verified in Resend
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // best-effort, per server instance

export function rateLimited(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Honeypot filled, or submitted faster than a person could. */
export function looksAutomated(body: Record<string, unknown>) {
  const startedAt = Number(body.startedAt);
  if (typeof body.website === "string" && body.website.length > 0) return "honeypot" as const;
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 3000) return "too_fast" as const;
  return null;
}

export function mailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);
}

export async function sendMail({ subject, rows, message, replyTo, attachments }: { subject: string; rows: [string, string][]; message?: string; replyTo?: string; attachments?: { filename: string; content: string }[] }) {
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + (message ? `\n\n${message}` : "");
  const html =
    `<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${rows
      .map(([k, v]) => `<tr><td style="color:#4b6155"><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`)
      .join("")}</table>` + (message ? `<p style="font-family:sans-serif;font-size:14px">${esc(message).replace(/\n/g, "<br>")}</p>` : "");
  const res = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL,
      to: [process.env.CONTACT_TO_EMAIL],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      text,
      html,
      ...(attachments?.length ? { attachments } : {}),
    }),
  }).catch(() => null);
  return Boolean(res && res.ok);
}
