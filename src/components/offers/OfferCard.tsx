"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { IconWhatsApp } from "@/components/brand/Icons";
import type { Offer, OfferStatus } from "@/content/offers";
import { track } from "@/lib/analytics";
import { waOffer } from "@/lib/wa";

export const ksh = (n: number) => `KSh ${n.toLocaleString("en-KE")}`;

/** One offer: photo, name, price, availability and contextual actions. */
export function OfferCard({ offer: o, status, priority = false }: { offer: Offer; status: OfferStatus; priority?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        track("offer_view", { offer_id: o.id });
        io.disconnect();
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [o.id]);
  const wa = waOffer(o.name);

  return (
    <article ref={ref} className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white text-charcoal shadow-[0_24px_50px_-36px_rgb(48_32_22/0.5)] ring-1 ring-espresso/5">
      <div className="relative aspect-[4/3] overflow-hidden bg-espresso">
        {o.image ? (
          <Image src={o.image.src} alt={o.image.alt} fill priority={priority} sizes="(min-width:1280px) 22vw, (min-width:640px) 45vw, 92vw" className="object-cover transition-transform duration-700 ease-[var(--ease-opal)] group-hover:scale-[1.05]" />
        ) : (
          <div className="absolute inset-0 flex items-end bg-brand-green p-6">
            <p className="font-display text-4xl leading-none text-white">{o.name}</p>
          </div>
        )}
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] ${status.today && !o.badge ? "bg-caramel text-espresso" : "bg-white/95 text-espresso"}`}>
          {status.label}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[1.65rem] leading-tight text-espresso">{o.name}</h3>
          <p className="shrink-0 pt-1 text-right">
            <span className="block text-xl font-bold tabular-nums text-caramel">{ksh(o.price)}</span>
            {o.originalPrice && <span className="text-xs text-muted line-through">{ksh(o.originalPrice)}</span>}
          </p>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{o.description}</p>
        {o.terms && <p className="mt-3 text-[0.7rem] leading-snug text-muted/80">{o.terms}</p>}
        <div className="mt-5 flex flex-wrap gap-2">
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" data-context={`offer:${o.id}`} onClick={() => track("offer_click", { offer_id: o.id, action: "whatsapp" })}
              className="btn btn-primary !min-h-11 flex-1 !px-4 !text-[0.68rem]">
              <IconWhatsApp width={16} height={16} /><span>{status.today || o.badge ? "Order on WhatsApp" : "Ask on WhatsApp"}</span>
            </a>
          )}
          {o.menuItemId && (
            <Link href={`/menu#item-${o.menuItemId}`} onClick={() => track("offer_click", { offer_id: o.id, action: "menu" })} className="btn btn-ghost-dark !min-h-11 !px-4 !text-[0.68rem]">
              <span>See on menu</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
