"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useIsClient } from "@/lib/useIsClient";
import { IconClose, IconCopy, IconMinus, IconPhone, IconPlus, IconWhatsApp } from "@/components/brand/Icons";
import { formatPrice } from "@/content/menu";
import { siteConfig, telUrl, whatsappUrl } from "@/content/site";
import { orderText, type OrderLine } from "./order";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  open: boolean;
  onClose: () => void;
  lines: OrderLine[];
  total: number;
  change: (key: string, d: number) => void;
  clear: () => void;
};

/** The visitor's order list. Nothing is charged here: it is sent to Opal, who confirm it. */
export function OrderTray({ open, onClose, lines, total, change, clear }: Props) {
  const mounted = useIsClient();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [how, setHow] = useState("Pick up");
  const [copied, setCopied] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], input, textarea"));
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (i === -1) return;
        if ((e.shiftKey && i === 0) || (!e.shiftKey && i === f.length - 1)) {
          e.preventDefault();
          f[e.shiftKey ? f.length - 1 : 0]?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); prevFocus?.focus?.(); };
  }, [open, onClose]);

  const text = orderText({ lines, total, name, how, note });
  const wa = whatsappUrl(text);
  const tel = telUrl();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[115] bg-obsidian/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.target === e.currentTarget && onClose()}>
          <motion.aside
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tray-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream text-espresso"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="flex items-center justify-between bg-espresso px-6 py-5 text-ivory">
              <div>
                <p className="eyebrow text-[0.6rem] text-caramel-soft">Your Opal order</p>
                <h2 id="tray-title" className="font-display mt-1 text-3xl">{lines.length ? "Looking good." : "Nothing yet."}</h2>
              </div>
              <button type="button" onClick={onClose} aria-label="Close your order" className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 transition hover:bg-ivory hover:text-espresso"><IconClose /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {lines.length === 0 ? (
                <p className="py-10 text-center text-muted">Tap <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-caramel align-middle text-obsidian"><IconPlus width={14} height={14} /></span> next to anything on the menu to add it here.</p>
              ) : (
                <ul className="divide-y divide-espresso/10">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li key={l.key} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30, height: 0 }} transition={{ duration: 0.35, ease: EASE }} className="flex items-center gap-3 py-4">
                        <div className="min-w-0 flex-1">
                          <p className="font-medium leading-snug">{l.name}{l.variant && <span className="text-muted"> · {l.variant}</span>}</p>
                          <p className="text-xs text-muted">{formatPrice(l.price)} each</p>
                        </div>
                        <div className="flex items-center rounded-full border border-espresso/15">
                          <button type="button" onClick={() => change(l.key, -1)} aria-label={`One less ${l.name}`} className="flex h-10 w-10 items-center justify-center"><IconMinus width={16} height={16} /></button>
                          <span className="w-6 text-center text-sm font-semibold">{l.qty}</span>
                          <button type="button" onClick={() => change(l.key, 1)} aria-label={`One more ${l.name}`} className="flex h-10 w-10 items-center justify-center"><IconPlus width={16} height={16} /></button>
                        </div>
                        <p className="w-20 text-right text-sm font-semibold tabular-nums">{formatPrice(l.price * l.qty)}</p>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
              {lines.length > 0 && (
                <div className="mt-4 space-y-4 border-t border-espresso/10 pt-5">
                  <fieldset>
                    <legend className="eyebrow mb-2 text-[0.6rem] text-muted">How</legend>
                    <div className="flex gap-2">
                      {["Pick up", "Eat in"].map((t) => (
                        <button key={t} type="button" aria-pressed={how === t} onClick={() => setHow(t)} className={`rounded-full px-4 py-2 text-sm transition ${how === t ? "bg-espresso text-ivory" : "border border-espresso/20 hover:border-espresso/50"}`}>{t}</button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="block text-sm"><span className="eyebrow mb-2 block text-[0.6rem] text-muted">Your name (optional)</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="given-name" className="h-11 w-full rounded-full border border-espresso/20 bg-ivory px-4 focus:border-brand-green focus:outline-none" /></label>
                  <label className="block text-sm"><span className="eyebrow mb-2 block text-[0.6rem] text-muted">Note (optional)</span>
                    <textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} rows={2} placeholder="e.g. no onions, arriving at 1pm" className="w-full rounded-2xl border border-espresso/20 bg-ivory px-4 py-3 focus:border-brand-green focus:outline-none" /></label>
                </div>
              )}
            </div>
            <div className="border-t border-espresso/10 bg-ivory px-6 py-5">
              <p className="mb-4 flex items-baseline justify-between">
                <span className="text-sm text-muted">Total</span>
                <motion.span key={total} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-3xl tabular-nums">{formatPrice(total)}</motion.span>
              </p>
              <div className="grid gap-2">
                {wa && (
                  <a href={lines.length ? wa : undefined} aria-disabled={!lines.length} target="_blank" rel="noopener noreferrer"
                    className={`btn w-full ${lines.length ? "btn-dark" : "pointer-events-none bg-espresso/15 text-espresso/45"}`}>
                    <IconWhatsApp width={18} height={18} /><span>Send on WhatsApp</span>
                  </a>
                )}
                {tel && (
                  <a href={tel} className={`btn w-full ${wa ? "btn-ghost-dark" : "btn-dark"}`}>
                    <IconPhone width={18} height={18} /><span>Call to order · {siteConfig.phone?.replace("+254 ", "0")}</span>
                  </a>
                )}
                <button type="button" onClick={copy} disabled={!lines.length} className="inline-flex items-center justify-center gap-2 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso/70 underline-offset-4 hover:underline disabled:opacity-40">
                  <IconCopy width={15} height={15} />{copied ? "Copied. Paste it in a message" : "Copy my order"}
                </button>
              </div>
              <p className="mt-2 text-center text-xs text-muted">Your list stays on this device. It becomes an order once Opal confirms it.</p>
              {lines.length > 0 && <button type="button" onClick={clear} className="mx-auto mt-2 block text-xs uppercase tracking-[0.14em] text-muted underline-offset-4 hover:underline">Clear list</button>}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
