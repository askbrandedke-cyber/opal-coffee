"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useIsClient } from "@/lib/useIsClient";
import { IconClose, IconMinus, IconPlus, IconWhatsApp } from "@/components/brand/Icons";
import { waItem } from "@/lib/wa";
import { formatPrice, type MenuItem, type MenuSection } from "@/content/menu";
import { TagBadges } from "./Tags";
import { TONE } from "./tones";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  item: MenuItem | null;
  section: MenuSection | null;
  initialVariant?: string;
  onClose: () => void;
  onAdd: (item: MenuItem, variant: string | undefined, qty: number) => void;
};

export function ItemSheet(props: Props) {
  const mounted = useIsClient();
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>{props.item && props.section && <Sheet key={props.item.id} {...props} item={props.item} section={props.section} />}</AnimatePresence>,
    document.body,
  );
}

function Sheet({ item, section, initialVariant, onClose, onAdd }: Props & { item: MenuItem; section: MenuSection }) {
  const [variant, setVariant] = useState(initialVariant ?? item.variants?.[0]?.label);
  const [qty, setQty] = useState(1);
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const img = item.photo ?? section.hero;
  const isCutout = img.src.includes("-cutout");
  const unit = item.variants?.find((v) => v.label === variant)?.price ?? item.price;
  const wa = waItem(item, variant, qty);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = Array.from(ref.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"));
        const i = f.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); prevFocus?.focus?.(); };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex items-end justify-center bg-obsidian/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-title"
        className="relative grid max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] bg-cream md:grid-cols-[1.05fr_1fr] md:overflow-hidden sm:rounded-[2rem]"
        initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-espresso shadow transition hover:bg-espresso hover:text-ivory">
          <IconClose />
        </button>
        <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[28rem]" style={{ backgroundColor: TONE[section.tone] }}>
          <motion.div className="absolute inset-0" initial={{ scale: 1.08, rotate: -2 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <Image src={img.src} alt={img.alt} fill sizes="(min-width:768px) 45vw, 100vw" quality={90} className={isCutout ? "object-contain p-10" : "object-cover"} />
          </motion.div>
          {!item.photo && (
            <p className="absolute bottom-3 left-4 rounded-full bg-obsidian/60 px-3 py-1 text-[0.65rem] uppercase tracking-[0.14em] text-ivory/90">From the {section.label.toLowerCase()} chapter</p>
          )}
        </div>
        <div className="flex flex-col p-7 sm:p-9 md:overflow-y-auto">
          <p className="eyebrow text-ember">{section.label} · {item.group}</p>
          <h2 id="item-title" className="font-display mt-4 text-[clamp(2.2rem,4vw,3.2rem)] leading-none text-espresso">{item.name}</h2>
          {item.tags?.length ? <TagBadges tags={item.tags} className="mt-4" /> : null}
          {item.description && <p className="text-lede mt-5 text-muted">{item.description}</p>}

          {item.variants && (
            <fieldset className="mt-7">
              <legend className="eyebrow mb-3 text-[0.6rem] text-muted">Choose</legend>
              <div className="flex flex-wrap gap-2">
                {item.variants.map((v) => (
                  <button key={v.label} type="button" aria-pressed={variant === v.label} onClick={() => setVariant(v.label)}
                    className={`rounded-2xl border px-4 py-2.5 text-left transition ${variant === v.label ? "border-espresso bg-espresso text-ivory" : "border-espresso/20 text-espresso hover:border-espresso/50"}`}>
                    <span className="block text-sm font-semibold">{v.label}</span>
                    <span className="block text-xs opacity-75">{formatPrice(v.price)}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div className="mt-auto pt-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full border border-espresso/20 text-espresso" role="group" aria-label="Quantity">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="flex h-12 w-12 items-center justify-center"><IconMinus /></button>
                <span className="w-7 text-center font-semibold" aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(30, q + 1))} aria-label="Increase quantity" className="flex h-12 w-12 items-center justify-center"><IconPlus /></button>
              </div>
              <button type="button" onClick={() => onAdd(item, variant, qty)} className="btn btn-dark flex-1 !px-5">
                <span>Add to order · {formatPrice(unit * qty)}</span>
              </button>
            </div>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-3 w-full">
                <IconWhatsApp width={18} height={18} /><span>Order this on WhatsApp</span>
              </a>
            )}
            <p className="mt-3 text-xs text-muted">Price from Opal&apos;s menu. Your order is confirmed only when the Opal team replies.</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
