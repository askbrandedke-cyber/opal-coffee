"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { CONSENT_KEY, GA_ID, eventForHref, track } from "@/lib/analytics";

const read = () => { try { return localStorage.getItem(CONSENT_KEY); } catch { return null; } };
const subscribe = (cb: () => void) => { window.addEventListener("storage", cb); window.addEventListener("opal-consent", cb); return () => { window.removeEventListener("storage", cb); window.removeEventListener("opal-consent", cb); }; };

/** Captures outbound-link clicks site-wide, and loads GA4 only after consent. */
export function AnalyticsProvider() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribe, read, () => "pending");
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const hit = eventForHref(a.getAttribute("href") || "");
      if (hit) track(hit[0], { ...hit[1], context: a.dataset.context || pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [pathname]);

  if (!GA_ID) return null;
  const set = (v: "granted" | "denied") => {
    try { localStorage.setItem(CONSENT_KEY, v); } catch {}
    window.dispatchEvent(new Event("opal-consent"));
    setDismissed(true);
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {consent === null && !dismissed && (
        <div role="dialog" aria-label="Analytics preference" className="fixed inset-x-3 bottom-24 z-[60] mx-auto max-w-xl rounded-2xl bg-espresso p-4 text-sm text-ivory shadow-2xl md:bottom-6">
          <p>We&apos;d like to measure which pages and buttons are used, to improve the site. No advertising, no selling of data.</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => set("granted")} className="rounded-full bg-caramel px-4 py-2 font-semibold text-obsidian">Allow</button>
            <button type="button" onClick={() => set("denied")} className="rounded-full border border-ivory/30 px-4 py-2">No thanks</button>
          </div>
        </div>
      )}
    </>
  );
}
