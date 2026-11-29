import { IconClock } from "@/components/brand/Icons";
import { DAYS, fmtTime, hoursKnown, phoneLocal, siteConfig } from "@/content/site";

/**
 * Opening hours, read from content/site.ts → `hours` (the only place to edit them).
 * Days not yet confirmed show "To be confirmed"; nothing is guessed.
 */
export function OpeningHours({ tone = "light", compact = false }: { tone?: "light" | "dark"; compact?: boolean }) {
  const dark = tone === "dark";
  const muted = dark ? "text-ivory/60" : "text-muted";
  return (
    <div>
      {!hoursKnown && (
        <p className={`flex gap-2.5 text-sm ${muted} ${compact ? "" : "mb-4"}`}>
          <IconClock width={18} height={18} className={`mt-0.5 shrink-0 ${dark ? "text-caramel" : "text-ember"}`} />
          <span>Opening hours are being confirmed. {phoneLocal ? <>Call or WhatsApp <span className={dark ? "text-ivory" : "text-espresso"}>{phoneLocal}</span> to check today&apos;s hours.</> : null}</span>
        </p>
      )}
      {(hoursKnown || !compact) && (
        <dl className={`divide-y ${dark ? "divide-ivory/10" : "divide-espresso/10"}`}>
          {DAYS.map((d) => {
            const h = siteConfig.hours[d];
            return (
              <div key={d} className="flex items-baseline justify-between gap-4 py-2 text-sm">
                <dt className={dark ? "text-ivory/80" : "text-espresso"}>{d}</dt>
                <dd className={`tabular-nums ${h === null ? `${muted} italic` : dark ? "text-ivory" : "font-medium text-espresso"}`}>
                  {h === null ? "To be confirmed" : h === "closed" ? "Closed" : `${fmtTime(h.open)} – ${fmtTime(h.close)}`}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
      {siteConfig.holidayHours.length > 0 && (
        <div className={`mt-4 rounded-2xl px-4 py-3 text-sm ${dark ? "bg-ivory/10 text-ivory/85" : "bg-vanilla text-espresso"}`}>
          <p className="eyebrow mb-1 text-[0.58rem]">Holiday hours</p>
          <ul className="space-y-0.5">{siteConfig.holidayHours.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

/** One-line summary for FAQ answers etc. */
export function hoursSummary() {
  if (!hoursKnown) return `Opening hours are being confirmed. Call or WhatsApp ${phoneLocal ?? "us"} to check today's hours.`;
  return DAYS.map((d) => {
    const h = siteConfig.hours[d];
    return `${d}: ${h === null ? "to be confirmed" : h === "closed" ? "closed" : `${fmtTime(h.open)}–${fmtTime(h.close)}`}`;
  }).join(" · ");
}
