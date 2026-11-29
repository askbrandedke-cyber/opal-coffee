"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { IconCheck, IconPhone, IconWhatsApp } from "@/components/brand/Icons";
import { EVENT_TYPES, WHERE, enquiryText, isCatering, validateEnquiry, type EnquiryErrors, type EnquiryInput } from "@/lib/enquiry";
import { phoneLocal, telUrl, whatsappUrl } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "not_configured" | "rate_limited" | "error";

const field =
  "w-full rounded-2xl border border-espresso/15 bg-ivory px-5 text-espresso placeholder:text-espresso/35 transition focus:outline-none focus:ring-2 focus:ring-brand-green/40 aria-[invalid=true]:border-[#a2402f]";

const nairobiToday = () => new Date(Date.now() + 3 * 3600_000).toISOString().slice(0, 10);
const noop = () => () => {};

/** Event & outside-catering enquiry. Posts to /api/enquiry (emailed to Opal). */
export function EnquiryForm({ preset }: { preset?: { where?: string; eventType?: string; nonce: number } }) {
  const today = useSyncExternalStore(noop, nairobiToday, () => "");
  const [v, setV] = useState<EnquiryInput>({
    where: WHERE[0], name: "", phone: "", email: "", eventType: "", date: "", location: "", guests: "", requirements: "", message: "",
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  useEffect(() => { startedAt.current = Date.now(); }, []);

  // Apply a preset chosen elsewhere on the page (e.g. "Enquire" on an event card).
  const [lastNonce, setLastNonce] = useState(preset?.nonce);
  if (preset && preset.nonce !== lastNonce) {
    setLastNonce(preset.nonce);
    setV((x) => ({ ...x, where: preset.where ?? x.where, eventType: preset.eventType ?? x.eventType }));
  }

  const set = (k: keyof EnquiryInput) => (e: { target: { value: string } }) => {
    setV((x) => ({ ...x, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };
  const catering = isCatering(v.where);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateEnquiry(v, today || nairobiToday());
    setErrors(errs);
    if (Object.keys(errs).length) { requestAnimationFrame(() => summaryRef.current?.focus()); return; }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, website: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setStatus("sent");
      else if (data.code === "not_configured") setStatus("not_configured");
      else if (data.code === "rate_limited") setStatus("rate_limited");
      else if (data.code === "invalid" && data.errors) { setErrors(data.errors); setStatus("idle"); }
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const waWithDetails = whatsappUrl(enquiryText(v));
  const tel = telUrl();
  const errList = Object.entries(errors).filter(([, m]) => m) as [keyof EnquiryInput, string][];

  if (status === "sent") {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-ivory p-10 text-center" role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-green text-ivory"><IconCheck width={28} height={28} /></span>
        <h3 className="font-display mt-6 text-4xl text-espresso">Enquiry sent. Thank you!</h3>
        <p className="mt-3 text-muted">The Opal team has your details and will call you on {v.phone} to plan the next steps.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-[2rem] bg-ivory p-6 shadow-[0_30px_60px_-40px_rgb(5_36_23/0.5)] sm:p-10" aria-labelledby="enquiry-title">
      <h3 id="enquiry-title" className="font-display text-3xl text-espresso sm:text-4xl">Event & catering enquiry</h3>
      <p className="mt-2 text-sm text-muted">Fields marked * are required. We use your details only to reply to this enquiry.</p>

      <AnimatePresence>
        {errList.length > 0 && (
          <motion.div ref={summaryRef} tabIndex={-1} role="alert" className="mt-6 rounded-2xl border border-[#a2402f]/40 bg-[#a2402f]/5 p-5 text-sm text-[#7c2f22] focus:outline-none"
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <p className="font-semibold">Please check {errList.length === 1 ? "one thing" : `${errList.length} things`}:</p>
            <ul className="mt-2 list-disc pl-5">{errList.map(([k, m]) => <li key={k}><a href={`#eq-${k}`} className="underline">{m}</a></li>)}</ul>
          </motion.div>
        )}
      </AnimatePresence>

      <fieldset className="mt-7">
        <legend className="eyebrow mb-3 text-[0.62rem] text-muted">Where will it be? *</legend>
        <div id="eq-where" className="grid gap-2 sm:grid-cols-2">
          {WHERE.map((w) => (
            <button key={w} type="button" aria-pressed={v.where === w} onClick={() => set("where")({ target: { value: w } })}
              className={`rounded-2xl border px-5 py-4 text-left text-sm transition ${v.where === w ? "border-espresso bg-espresso text-ivory" : "border-espresso/15 text-espresso hover:border-espresso/40"}`}>
              {w}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name *" error={errors.name}>
          <input id="eq-name" autoComplete="name" value={v.name} onChange={set("name")} aria-invalid={!!errors.name} className={`${field} h-14`} />
        </Field>
        <Field id="phone" label="Phone number *" error={errors.phone}>
          <input id="eq-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="07XX XXX XXX" value={v.phone} onChange={set("phone")} aria-invalid={!!errors.phone} className={`${field} h-14`} />
        </Field>
        <Field id="email" label="Email (optional)" error={errors.email}>
          <input id="eq-email" type="email" inputMode="email" autoComplete="email" value={v.email} onChange={set("email")} aria-invalid={!!errors.email} className={`${field} h-14`} />
        </Field>
        <Field id="eventType" label="Type of event *" error={errors.eventType}>
          <select id="eq-eventType" value={v.eventType} onChange={set("eventType")} aria-invalid={!!errors.eventType} className={`${field} h-14 appearance-none`}>
            <option value="">Choose…</option>
            {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field id="date" label="Event date *" error={errors.date}>
          <input id="eq-date" type="date" min={today || undefined} value={v.date} onChange={set("date")} aria-invalid={!!errors.date} className={`${field} h-14`} />
        </Field>
        <Field id="guests" label="Estimated guests *" error={errors.guests}>
          <input id="eq-guests" type="number" inputMode="numeric" min={1} max={5000} value={v.guests} onChange={set("guests")} aria-invalid={!!errors.guests} className={`${field} h-14`} />
        </Field>
      </div>
      <div className="mt-5">
        <Field id="location" label={catering ? "Event location *" : "Location"} error={errors.location}>
          {catering ? (
            <input id="eq-location" autoComplete="street-address" placeholder="Venue, area and town" value={v.location} onChange={set("location")} aria-invalid={!!errors.location} className={`${field} h-14`} />
          ) : (
            <p id="eq-location" className="flex h-14 items-center rounded-2xl bg-vanilla px-5 text-espresso">At Opal Coffee, Ngong Town</p>
          )}
        </Field>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field id="requirements" label={catering ? "Catering requirements" : "Food, drinks & set-up"} error={errors.requirements}>
          <textarea id="eq-requirements" rows={4} placeholder={catering ? "e.g. buffet lunch, platters, tea & snacks, vegetarian options" : "e.g. cake, platters, mocktails, decorations"} value={v.requirements} onChange={set("requirements")} aria-invalid={!!errors.requirements} className={`${field} py-4`} />
        </Field>
        <Field id="message" label="Additional message" error={errors.message}>
          <textarea id="eq-message" rows={4} value={v.message} onChange={set("message")} aria-invalid={!!errors.message} className={`${field} py-4`} />
        </Field>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn btn-dark min-w-48 disabled:opacity-60">
          {status === "sending" ? (<><span className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/30 border-t-ivory" aria-hidden="true" /><span>Sending…</span></>) : <span>Send enquiry</span>}
        </button>
        {waWithDetails && (
          <a href={waWithDetails} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
            <IconWhatsApp width={18} height={18} /><span>Send on WhatsApp instead</span>
          </a>
        )}
      </div>

      <div aria-live="polite">
        {status === "not_configured" && (
          <div className="mt-6 rounded-2xl bg-vanilla p-5 text-sm text-espresso" role="status">
            <p className="font-semibold">Your enquiry has NOT been sent yet: online email isn&apos;t switched on.</p>
            <p className="mt-1 text-muted">Please send the same details on WhatsApp (they&apos;re filled in for you) or call us.</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {waWithDetails && <a className="btn btn-dark !min-h-11" href={waWithDetails} target="_blank" rel="noopener noreferrer"><IconWhatsApp width={16} height={16} /><span>Send on WhatsApp</span></a>}
              {tel && <a className="btn btn-ghost-dark !min-h-11" href={tel}><IconPhone width={16} height={16} /><span>Call {phoneLocal}</span></a>}
            </div>
          </div>
        )}
        {status === "rate_limited" && <p className="mt-6 text-sm text-[#7c2f22]" role="alert">You&apos;ve sent a few enquiries in a short time. Please wait a few minutes, or WhatsApp us.</p>}
        {status === "error" && <p className="mt-6 text-sm text-[#7c2f22]" role="alert">Something went wrong and your enquiry wasn&apos;t sent. Please try again, or send it on WhatsApp.</p>}
      </div>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`eq-${id}`} className="eyebrow mb-2 block text-[0.62rem] text-muted">{label}</label>
      {children}
      {error && <p id={`eq-${id}-err`} className="mt-2 text-sm text-[#a2402f]">{error}</p>}
    </div>
  );
}
