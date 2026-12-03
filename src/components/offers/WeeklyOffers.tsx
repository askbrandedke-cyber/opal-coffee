"use client";

import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useMemo, useState } from "react";
import { IconArrowRight } from "@/components/brand/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { currentOffers } from "@/content/offers";
import { OfferCard } from "./OfferCard";
import { useNairobiNow } from "./useNairobiDay";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Home-page feature: today's offers first, then the week's recurring offers. */
export function WeeklyOffers() {
  const { date, day } = useNairobiNow();
  const list = currentOffers(date, day, true);
  if (!list.length) return null;
  const isMonday = day === "Monday";

  return (
    <section id="offers" aria-labelledby="offers-title" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><p className="eyebrow text-ember">Weekly offers</p></Reveal>
            <h2 id="offers-title" className="font-display text-mega mt-4 text-espresso">Great offers, <em className="text-brand-green">every week.</em></h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lede text-muted">
              {isMonday ? "It's Monday: the Burger & Shake Combos are on today. " : "Burger & Shake Combos every Monday, plus this week's specials. "}
              In-store prices at Opal Coffee.
            </p>
            <Link href="/offers" className="nav-link mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-espresso">
              View all weekly offers <IconArrowRight width={16} height={16} />
            </Link>
          </div>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {list.slice(0, 4).map(({ offer, status }, i) => (
            <Reveal as="li" key={offer.id} delay={i * 0.06}><OfferCard offer={offer} status={status} /></Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** /offers page browser with filters. */
export function OffersBrowser() {
  const { date, day } = useNairobiNow();
  const all = currentOffers(date, day);
  const tabs = useMemo(() => {
    const t = [{ id: "all", label: "All offers" }, { id: "today", label: "Available today" }];
    if (all.some((x) => x.offer.badge)) t.push({ id: "week", label: "This week's specials" });
    if (all.some((x) => x.offer.days.includes("Monday"))) t.push({ id: "monday", label: "Every Monday" });
    return t;
  }, [all]);
  const [tab, setTab] = useState("all");
  const shown = all.filter(({ offer, status }) =>
    tab === "all" ? true : tab === "today" ? status.today : tab === "week" ? Boolean(offer.badge) : offer.days.includes("Monday"));
  const groups = [...new Set(shown.map((x) => x.offer.campaign ?? ""))];

  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8">
      <LayoutGroup id="offer-tabs">
        <div role="group" aria-label="Filter offers" className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 py-8 sm:mx-0 sm:px-0">
          {tabs.map((t) => {
            const on = tab === t.id;
            return (
              <button key={t.id} type="button" aria-pressed={on} onClick={() => setTab(t.id)} className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm transition-colors ${on ? "text-white" : "text-espresso/70 hover:text-espresso"}`}>
                {on && <motion.span layoutId="offer-pill" className="absolute inset-0 rounded-full bg-brand-green" transition={{ duration: 0.4, ease: EASE }} />}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>
      <p className="sr-only" aria-live="polite">{shown.length} offers shown</p>
      {shown.length === 0 && (
        <p className="rounded-[1.5rem] bg-white p-8 text-muted">No offers match today. The Monday Burger & Shake Combos are back every Monday, and this week&apos;s specials are listed under &ldquo;All offers&rdquo;.</p>
      )}
      <AnimatePresence mode="popLayout" initial={false}>
        {groups.map((g) => (
          <motion.section key={g || "other"} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="mb-14">
            {g && <h2 className="font-display mb-6 text-3xl italic text-brand-green">{g}</h2>}
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shown.filter((x) => (x.offer.campaign ?? "") === g).map(({ offer, status }) => (
                <motion.li key={offer.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35, ease: EASE }}>
                  <OfferCard offer={offer} status={status} />
                </motion.li>
              ))}
            </ul>
          </motion.section>
        ))}
      </AnimatePresence>
    </div>
  );
}
