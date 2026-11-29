"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { IconWhatsApp } from "@/components/brand/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { formatPrice } from "@/content/menu";
import { activeOffers, offers } from "@/content/offers";
import { waOffer, waOrder } from "@/lib/wa";

// Nairobi calendar day (UTC+3). Re-read on the client so expired offers vanish
// without a rebuild; the server render uses the build day.
const nairobiToday = () => new Date(Date.now() + 3 * 3600_000).toISOString().slice(0, 10);
const noop = () => () => {};
const BUILD_DAY = nairobiToday();

/** "Special offers at Opal": reads content/offers.ts and hides expired offers automatically. */
export function SpecialOffers() {
  const today = useSyncExternalStore(noop, nairobiToday, () => BUILD_DAY);
  const list = activeOffers(today);
  const wa = waOrder();

  return (
    <section id="offers" aria-labelledby="offers-title" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal><p className="eyebrow text-ember">This week at Opal</p></Reveal>
            <h2 id="offers-title" className="font-display text-title mt-4 text-espresso">Special offers <em>at Opal.</em></h2>
          </div>
          {list.length > 0 && <p className="max-w-sm text-muted">Offers run while stocks last. Ask the team or send us a WhatsApp to check today&apos;s availability.</p>}
        </div>

        {list.length > 0 ? (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((o) => {
              const href = waOffer(o.title);
              return (
                <li key={o.id} className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-ivory shadow-[0_24px_50px_-36px_rgb(5_36_23/0.5)]">
                  <div className="relative aspect-[3/2] overflow-hidden bg-brand-green">
                    <Image src={o.image.src} alt={o.image.alt} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className={`${o.image.src.includes("-cutout") ? "object-contain p-6" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.05]`} />
                    <span className="absolute left-4 top-4 rounded-full bg-caramel px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-obsidian">{o.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[1.8rem] leading-tight text-espresso">{o.title}</h3>
                      {o.price != null && <p className="shrink-0 pt-1 font-semibold text-ember">{formatPrice(o.price)}</p>}
                    </div>
                    <p className="mt-2 text-muted">{o.description}</p>
                    <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted">Until {new Date(`${o.end}T12:00:00`).toLocaleDateString("en-KE", { day: "numeric", month: "long" })}</p>
                    {href && (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-6 self-start !min-h-11">
                        <IconWhatsApp width={16} height={16} /><span>Ask on WhatsApp</span>
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-10 flex flex-col items-start gap-6 rounded-[2rem] bg-brand-green p-8 text-ivory sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <p className="font-display text-3xl leading-tight sm:text-4xl">Ask about today&apos;s specials.</p>
              <p className="mt-2 max-w-xl text-ivory/80">New offers are announced here first. In the meantime, our team is happy to tell you what&apos;s fresh today.</p>
            </div>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary shrink-0">
                <IconWhatsApp width={18} height={18} /><span>Ask on WhatsApp</span>
              </a>
            )}
          </div>
        )}
        {offers.length === 0 && <span className="sr-only">No offers are listed at the moment.</span>}
      </div>
    </section>
  );
}
