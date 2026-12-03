"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { IconCheck, IconPhone, IconWhatsApp } from "@/components/brand/Icons";
import { phoneLocal, telUrl, whatsappUrl } from "@/content/site";
import { track } from "@/lib/analytics";
import {
  CAKE_NOTICE_HOURS, CAKE_OCCASIONS, FIELDS, FIELD_LABEL, OCCASIONS, PHOTO_MAX_BYTES, PHOTO_TYPES, SERVICES, SERVICE_IDS,
  emptyEnquiry, enquiryText, isService, nairobiInstant, nairobiToday, validateEnquiry,
  type EnquiryErrors, type EnquiryInput, type Service,
} from "@/lib/enquiry";

const EASE = [0.22, 1, 0.36, 1] as const;
const field =
  "w-full rounded-2xl border border-espresso/15 bg-white px-5 text-charcoal placeholder:text-espresso/35 transition focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/25 aria-[invalid=true]:border-[#a2402f]";

/* ── Preselecting a service from anywhere: openEnquiry("cake") or #enquire-cake ── */
const EVT = "opal-enquiry";
export function openEnquiry(service: Service) {
  window.dispatchEvent(new CustomEvent(EVT, { detail: service }));
  const el = document.getElementById("enquire");
  el?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  window.setTimeout(() => document.getElementById("eq-name")?.focus({ preventScroll: true }), 650);
}
const hashService = () => {
  const m = /^#enquire-([a-z-]+)$/.exec(location.hash);
  return m && isService(m[1]) ? m[1] : "";
};
const subMinute = (cb: () => void) => { const t = setInterval(cb, 60_000); return () => clearInterval(t); };
const subHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };

type Status = "idle" | "sending" | "sent" | "not_configured" | "rate_limited" | "error";

export function EnquiryForm({ initial = "event", services = SERVICE_IDS, title = "Send us an enquiry" }: { initial?: Service; services?: Service[]; title?: string }) {
  const fromHash = useSyncExternalStore(subHash, hashService, () => "");
  const [chosen, setChosen] = useState<Service | null>(null);
  const service: Service = chosen ?? (fromHash && services.includes(fromHash as Service) ? (fromHash as Service) : initial);
  const [values, setValues] = useState<Record<Service, EnquiryInput>>(() => Object.fromEntries(SERVICE_IDS.map((s) => [s, emptyEnquiry(s)])) as Record<Service, EnquiryInput>);
  const v = values[service];
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [photo, setPhoto] = useState<{ name: string; data: string } | null>(null);
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => { startedAt.current = Date.now(); }, []);
  // Arriving at /page#enquire-cake: bring the form into view.
  useEffect(() => {
    if (fromHash) document.getElementById("enquire")?.scrollIntoView({ block: "start" });
  }, [fromHash]);
  useEffect(() => {
    const on = (e: Event) => {
      const s = (e as CustomEvent<string>).detail;
      if (isService(s) && services.includes(s)) { setChosen(s); setErrors({}); setStatus("idle"); }
    };
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
  }, [services]);

  const set = (k: keyof EnquiryInput) => (e: { target: { value: string } }) => {
    const val = e.target.value;
    setValues((all) => ({ ...all, [service]: { ...all[service], [k]: val } }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };
  // Name, phone and email carry across services.
  const setShared = (k: "name" | "phone" | "email") => (e: { target: { value: string } }) => {
    const val = e.target.value;
    setValues((all) => Object.fromEntries(SERVICE_IDS.map((s) => [s, { ...all[s], [k]: val }])) as Record<Service, EnquiryInput>);
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    setErrors((er) => ({ ...er, photo: undefined }));
    if (!f) { setPhoto(null); return; }
    if (!PHOTO_TYPES.includes(f.type)) { setErrors((er) => ({ ...er, photo: "Please choose a JPG, PNG or WebP image." })); e.target.value = ""; return; }
    if (f.size > PHOTO_MAX_BYTES) { setErrors((er) => ({ ...er, photo: "Please choose an image under 3 MB." })); e.target.value = ""; return; }
    const r = new FileReader();
    r.onload = () => setPhoto({ name: f.name, data: String(r.result) });
    r.readAsDataURL(f);
  };

  async function submit(e?: FormEvent) {
    e?.preventDefault();
    const errs = validateEnquiry(v);
    if (errors.photo) errs.photo = errors.photo;
    setErrors(errs);
    if (Object.keys(errs).length) { requestAnimationFrame(() => summaryRef.current?.focus()); return; }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, ...(service === "cake" && photo ? { photo: photo.data } : {}), website: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setStatus("sent"); track("enquiry_submit", { service, result: "sent" }); }
      else if (data.code === "not_configured") { setStatus("not_configured"); track("enquiry_submit", { service, result: "not_configured" }); }
      else if (data.code === "rate_limited") setStatus("rate_limited");
      else if (data.code === "invalid" && data.errors) { setErrors(data.errors); setStatus("idle"); }
      else { setStatus("error"); track("enquiry_submit", { service, result: "error" }); }
    } catch {
      setStatus("error");
      track("enquiry_submit", { service, result: "error" });
    }
  }

  const fields = FIELDS[service];
  const L = FIELD_LABEL(service);
  const wa = whatsappUrl(enquiryText(v));
  const tel = telUrl();
  const errList = Object.entries(errors).filter(([, m]) => m) as [string, string][];
  const has = (k: keyof EnquiryInput) => fields.includes(k);
  // Client-clock values (empty during server render, so hydration always matches).
  const today = useSyncExternalStore(subMinute, () => nairobiToday(), () => "");
  const cakeHint = useSyncExternalStore(subMinute, () => cakeEarliest(), () => "");

  if (status === "sent") {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-white p-10 text-center shadow-[0_30px_60px_-40px_rgb(48_32_22/0.5)]" role="status" tabIndex={-1}>
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-green text-white"><IconCheck width={28} height={28} /></span>
        <h3 className="font-display mt-6 text-3xl text-espresso sm:text-4xl">Thank you, {v.name.split(" ")[0]}.</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">Your enquiry has been received. Our team will contact you to confirm availability and arrangements.</p>
        <button type="button" onClick={() => { setStatus("idle"); setPhoto(null); setValues((all) => ({ ...all, [service]: { ...emptyEnquiry(service), name: v.name, phone: v.phone, email: v.email } })); }} className="btn btn-ghost-dark mt-8"><span>Send another enquiry</span></button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative rounded-[2rem] bg-white p-6 shadow-[0_30px_60px_-40px_rgb(48_32_22/0.5)] sm:p-10" aria-labelledby="enquiry-title">
      <h3 id="enquiry-title" className="font-display text-3xl text-espresso sm:text-4xl">{title}</h3>
      <p className="mt-2 text-sm text-muted">Fields marked * are required. We only use your details to reply about this enquiry.</p>

      {services.length > 1 && (
        <fieldset className="mt-7">
          <legend className="eyebrow mb-3 text-[0.62rem] text-muted">I&apos;m enquiring about *</legend>
          <div className="flex flex-wrap gap-2" id="eq-service">
            {services.map((s) => {
              const on = s === service;
              return (
                <button key={s} type="button" aria-pressed={on} onClick={() => { setChosen(s); setErrors({}); }}
                  className={`relative rounded-full px-4 py-2.5 text-sm transition-colors ${on ? "text-white" : "border border-espresso/15 text-espresso hover:border-espresso/40"}`}>
                  {on && <motion.span layoutId="svc-pill" className="absolute inset-0 rounded-full bg-brand-green" transition={{ duration: 0.35, ease: EASE }} />}
                  <span className="relative">{SERVICES[s].short}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {service === "cake" && (
        <p className="mt-6 flex gap-3 rounded-2xl border-2 border-caramel bg-[#fff3e2] px-5 py-4 text-sm text-espresso" role="note">
          <strong className="h-fit shrink-0 whitespace-nowrap rounded-full bg-caramel px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide">24 hrs</strong>
          <span>All customised celebration cakes must be ordered at least {CAKE_NOTICE_HOURS} hours in advance.{cakeHint && <> Earliest collection right now: <strong>{cakeHint}</strong>.</>}</span>
        </p>
      )}

      <AnimatePresence>
        {errList.length > 0 && (
          <motion.div ref={summaryRef} tabIndex={-1} role="alert" className="mt-6 rounded-2xl border border-[#a2402f]/40 bg-[#a2402f]/5 p-5 text-sm text-[#7c2f22] focus:outline-none"
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <p className="font-semibold">Please check {errList.length === 1 ? "one thing" : `${errList.length} things`}:</p>
            <ul className="mt-2 list-disc pl-5">{errList.map(([k, m]) => <li key={k}><a href={`#eq-${k}`} className="underline">{m}</a></li>)}</ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name *" error={errors.name}>
          <input id="eq-name" autoComplete="name" value={v.name} onChange={setShared("name")} aria-invalid={!!errors.name} className={`${field} h-14`} />
        </Field>
        <Field id="phone" label="Phone number *" error={errors.phone}>
          <input id="eq-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="07XX XXX XXX" value={v.phone} onChange={setShared("phone")} aria-invalid={!!errors.phone} className={`${field} h-14`} />
        </Field>
        <Field id="email" label="Email (optional)" error={errors.email}>
          <input id="eq-email" type="email" inputMode="email" autoComplete="email" value={v.email} onChange={setShared("email")} aria-invalid={!!errors.email} className={`${field} h-14`} />
        </Field>

        <AnimatePresence initial={false} mode="popLayout">
          {has("occasion") && (
            <Reveal key={`occ-${service}`}>
              <Field id="occasion" label={`${L.occasion} *`} error={errors.occasion}>
                <select id="eq-occasion" value={v.occasion} onChange={set("occasion")} aria-invalid={!!errors.occasion} className={`${field} h-14 appearance-none`}>
                  <option value="">Choose…</option>
                  {(service === "cake" ? CAKE_OCCASIONS : OCCASIONS).map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
            </Reveal>
          )}
          <Reveal key={`date-${service}`}>
            <Field id="date" label={`${L.date} *`} error={errors.date}>
              <input id="eq-date" type="date" min={today || undefined} value={v.date} onChange={set("date")} aria-invalid={!!errors.date} className={`${field} h-14`} />
            </Field>
          </Reveal>
          {has("time") && (
            <Reveal key={`time-${service}`}>
              <Field id="time" label={`${L.time} *`} error={errors.time} hint="6 AM – 10 PM">
                <input id="eq-time" type="time" min="06:00" max="21:59" step={900} value={v.time} onChange={set("time")} aria-invalid={!!errors.time} className={`${field} h-14`} />
              </Field>
            </Reveal>
          )}
          {has("guests") && (
            <Reveal key={`guests-${service}`}>
              <Field id="guests" label={`${L.guests} *`} error={errors.guests}>
                <input id="eq-guests" type="number" inputMode="numeric" min={1} max={5000} value={v.guests} onChange={set("guests")} aria-invalid={!!errors.guests} className={`${field} h-14`} />
              </Field>
            </Reveal>
          )}
          {has("flavour") && (
            <Reveal key={`flavour-${service}`}>
              <Field id="flavour" label={L.flavour} error={errors.flavour}>
                <input id="eq-flavour" value={v.flavour} onChange={set("flavour")} placeholder="Tell us what you'd like; we'll confirm what's possible" className={`${field} h-14`} />
              </Field>
            </Reveal>
          )}
          {has("location") && (
            <Reveal key={`loc-${service}`} wide>
              <Field id="location" label={`${L.location} *`} error={errors.location}>
                <input id="eq-location" autoComplete="street-address" placeholder="Venue, area and town" value={v.location} onChange={set("location")} aria-invalid={!!errors.location} className={`${field} h-14`} />
              </Field>
            </Reveal>
          )}
          {has("theme") && (
            <Reveal key={`theme-${service}`}>
              <Field id="theme" label={L.theme} error={errors.theme}>
                <input id="eq-theme" value={v.theme} onChange={set("theme")} placeholder="Colours, characters, style" className={`${field} h-14`} />
              </Field>
            </Reveal>
          )}
          {has("cakeMessage") && (
            <Reveal key={`msg-${service}`}>
              <Field id="cakeMessage" label={L.cakeMessage} error={errors.cakeMessage}>
                <input id="eq-cakeMessage" maxLength={120} value={v.cakeMessage} onChange={set("cakeMessage")} placeholder="e.g. Happy 30th, Amina!" className={`${field} h-14`} />
              </Field>
            </Reveal>
          )}
          {has("requirements") && (
            <Reveal key={`req-${service}`} wide>
              <Field id="requirements" label={L.requirements} error={errors.requirements}>
                <textarea id="eq-requirements" rows={3} value={v.requirements} onChange={set("requirements")} placeholder={service === "catering" ? "e.g. lunch for the team, tea & snacks, vegetarian options" : "e.g. flavour, size, design"} className={`${field} py-4`} />
              </Field>
            </Reveal>
          )}
          {has("requests") && (
            <Reveal key={`reqs-${service}`} wide>
              <Field id="requests" label={L.requests} error={errors.requests}>
                <textarea id="eq-requests" rows={3} value={v.requests} onChange={set("requests")} className={`${field} py-4`} />
              </Field>
            </Reveal>
          )}
          {service === "cake" && (
            <Reveal key="photo" wide>
              <Field id="photo" label="Inspiration photo (optional)" error={errors.photo} hint="JPG, PNG or WebP, up to 3 MB">
                <input id="eq-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={onPhoto}
                  className="block w-full rounded-2xl border border-dashed border-espresso/25 bg-cream px-5 py-4 text-sm text-muted file:mr-4 file:rounded-full file:border-0 file:bg-espresso file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-wide file:text-white" />
                {photo && <p className="mt-2 text-xs text-brand-green">Attached: {photo.name}</p>}
              </Field>
            </Reveal>
          )}
          <Reveal key={`message-${service}`} wide>
            <Field id="message" label={L.message} error={errors.message}>
              <textarea id="eq-message" rows={3} value={v.message} onChange={set("message")} className={`${field} py-4`} />
            </Field>
          </Reveal>
        </AnimatePresence>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn btn-primary min-w-52 disabled:opacity-60">
          {status === "sending" ? (<><span className="h-4 w-4 animate-spin rounded-full border-2 border-espresso/30 border-t-espresso" aria-hidden="true" /><span>Sending…</span></>) : <span>Send enquiry</span>}
        </button>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" data-context={`enquiry:${service}`} onClick={() => track("enquiry_whatsapp", { service })} className="btn btn-ghost-dark">
            <IconWhatsApp width={18} height={18} /><span>Send on WhatsApp instead</span>
          </a>
        )}
      </div>

      <div aria-live="polite">
        {status === "not_configured" && (
          <div className="mt-6 rounded-2xl bg-vanilla p-5 text-sm text-espresso" role="status">
            <p className="font-semibold">Your enquiry has not been sent: online enquiries by email aren&apos;t switched on yet.</p>
            <p className="mt-1 text-muted">Please send the same details on WhatsApp (they&apos;re filled in for you{photo ? "; attach your inspiration photo there" : ""}) or call us.</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {wa && <a className="btn btn-dark !min-h-11" href={wa} target="_blank" rel="noopener noreferrer" data-context={`enquiry:${service}`}><IconWhatsApp width={16} height={16} /><span>Send on WhatsApp</span></a>}
              {tel && <a className="btn btn-ghost-dark !min-h-11" href={tel}><IconPhone width={16} height={16} /><span>Call {phoneLocal}</span></a>}
            </div>
          </div>
        )}
        {status === "rate_limited" && <p className="mt-6 text-sm text-[#7c2f22]" role="alert">You&apos;ve sent several enquiries in a short time. Please wait a few minutes, or send it on WhatsApp.</p>}
        {status === "error" && (
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-[#7c2f22]" role="alert">
            <span>Something went wrong and your enquiry wasn&apos;t sent.</span>
            <button type="button" onClick={() => submit()} className="rounded-full border border-[#7c2f22]/40 px-4 py-1.5 font-semibold">Try again</button>
          </div>
        )}
      </div>
    </form>
  );
}

function cakeEarliest() {
  const t = Date.now() + 24 * 3600_000;
  const d = new Date(t + 3 * 3600_000);
  const date = d.toISOString().slice(0, 10);
  let mins = d.getUTCHours() * 60 + d.getUTCMinutes();
  mins = Math.ceil(mins / 15) * 15;
  let day = date;
  if (mins < 6 * 60) mins = 6 * 60;
  if (mins >= 22 * 60) { mins = 6 * 60; day = new Date(nairobiInstant(date, "12:00") + 24 * 3600_000 + 3 * 3600_000).toISOString().slice(0, 10); }
  const at = new Date(nairobiInstant(day, `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`));
  return at.toLocaleString("en-KE", { timeZone: "Africa/Nairobi", weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });
}

function Reveal({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <motion.div layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className={wide ? "sm:col-span-2" : ""}>
      {children}
    </motion.div>
  );
}

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`eq-${id}`} className="eyebrow mb-2 flex justify-between gap-2 text-[0.62rem] text-muted">
        <span>{label}</span>{hint && <span className="normal-case tracking-normal">{hint}</span>}
      </label>
      {children}
      {error && <p id={`eq-${id}-err`} className="mt-2 text-sm text-[#a2402f]">{error}</p>}
    </div>
  );
}

/** A CTA button that preselects a service in the page's enquiry form. */
export function EnquireButton({ service, children, variant = "primary", className = "" }: { service: Service; children: ReactNode; variant?: "primary" | "dark" | "ghost-dark" | "ghost-light"; className?: string }) {
  return (
    <a href={`#enquire-${service}`} onClick={(e) => { e.preventDefault(); history.replaceState(null, "", `#enquire-${service}`); openEnquiry(service); }} className={`btn btn-${variant} ${className}`}>
      <span>{children}</span>
    </a>
  );
}
