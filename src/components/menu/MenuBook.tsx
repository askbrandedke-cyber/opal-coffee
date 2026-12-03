"use client";

import Image from "next/image";
import {
  AnimatePresence, LayoutGroup, motion, useMotionValue, useReducedMotion, useScroll, useSpring,
} from "motion/react";
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { IconCheck, IconClose, IconPlus, IconSearch, IconWhatsApp } from "@/components/brand/Icons";
import { waItem } from "@/lib/wa";
import {
  formatPrice, legacyIds, maxPrice, menuById, sections as ALL, type MenuItem, type MenuSection, type SectionId, type Tag,
} from "@/content/menu";
import { useIsClient } from "@/lib/useIsClient";
import { ItemSheet } from "./ItemSheet";
import { OrderTray } from "./OrderTray";
import { useOrder } from "./order";
import { TagIcons, TAGS } from "./Tags";
import { TONE } from "./tones";
import { MenuDial } from "./MenuDial";

const EASE = [0.22, 1, 0.36, 1] as const;
const BUDGET_MAX = Math.ceil(maxPrice / 100) * 100;
const STEP = 360 / ALL.length;

const norm = (d: number, n: number) => ((((d % n) + n) % n) + n / 2) % n - n / 2;

export function MenuBook() {
  const reduce = useReducedMotion();
  const isClient = useIsClient();
  const order = useOrder();

  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());
  const [tags, setTags] = useState<Tag[]>([]);
  const [budget, setBudget] = useState(BUDGET_MAX);
  const [sizes, setSizes] = useState<Partial<Record<SectionId, number>>>({});
  const [dial, setDial] = useState({ idx: 0, rot: 0 });
  const [open, setOpen] = useState<{ id: string; variant?: string } | null>(null);
  const [trayOpen, setTrayOpen] = useState(false);
  const [bump, setBump] = useState(0);

  const sectionEls = useRef<Map<string, HTMLElement>>(new Map());
  const contentRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const jumping = useRef(false);

  const { scrollYProgress } = useScroll({ target: contentRef, offset: ["start 60%", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const filtering = q.length > 0 || tags.length > 0 || budget < BUDGET_MAX;

  /* ── Filtering ─────────────────────────────────────────────────────── */
  const view = useMemo(() => {
    const match = (it: MenuItem, sec: MenuSection) => {
      if (budget < BUDGET_MAX && it.price > budget) return false;
      if (tags.length && !tags.every((t) => it.tags?.includes(t) || (t === "iced" && sec.id === "cold" && /iced|shake|smoothie|juice|mojito|lemonade|colada/i.test(it.name)))) return false;
      if (!q) return true;
      return `${it.name} ${it.description ?? ""} ${it.group} ${sec.label}`.toLowerCase().includes(q);
    };
    return ALL.map((s) => {
      const groups = s.groups.map((g) => ({ ...g, items: g.items.filter((it) => match(it, s)) })).filter((g) => g.items.length);
      const items = groups.flatMap((g) => g.items);
      return { ...s, groups, count: items.length, from: items.length ? Math.min(...items.map((x) => x.price)) : null };
    });
  }, [q, tags, budget]);

  const counts = useMemo(() => Object.fromEntries(view.map((s) => [s.id, s.count])), [view]);
  const from = useMemo(() => Object.fromEntries(view.map((s) => [s.id, s.from])), [view]);
  const total = view.reduce((n, s) => n + s.count, 0);

  /* ── Active chapter ────────────────────────────────────────────────── */
  const setActive = useCallback((idx: number) => {
    setDial((d) => (d.idx === idx ? d : { idx, rot: d.rot - norm(idx - d.idx, ALL.length) * STEP }));
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (jumping.current) return;
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!hit) return;
        const idx = ALL.findIndex((s) => s.id === hit.target.id);
        if (idx >= 0) setActive(idx);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sectionEls.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [setActive, view]);

  // Keep the active chip visible in the phone rail.
  useEffect(() => {
    const chip = railRef.current?.querySelector<HTMLElement>(`[data-chip="${ALL[dial.idx].id}"]`);
    const rail = railRef.current;
    if (chip && rail) rail.scrollTo({ left: chip.offsetLeft - rail.clientWidth / 2 + chip.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
  }, [dial.idx, reduce]);

  const jump = useCallback((idx: number) => {
    const id = ALL[idx].id;
    const el = sectionEls.current.get(id);
    setActive(idx);
    history.replaceState(null, "", `#${id}`);
    if (!el) return;
    jumping.current = true;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => { jumping.current = false; }, 900);
  }, [reduce, setActive]);

  // Deep links: /menu#pizza, /menu#item-opal-supreme (and older #item-cafe-latte links)
  useEffect(() => {
    const apply = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (!h) return;
      const si = ALL.findIndex((s) => s.id === h);
      if (si >= 0) { requestAnimationFrame(() => jump(si)); return; }
      if (h.startsWith("item-")) {
        const raw = h.slice(5);
        const id = menuById[raw] ? raw : legacyIds[raw];
        const it = id ? menuById[id] : undefined;
        if (!it) return;
        const idx = ALL.findIndex((s) => s.id === it.section);
        requestAnimationFrame(() => {
          document.getElementById(`item-${it.id}`)?.scrollIntoView({ block: "center" });
          setActive(idx);
          setOpen({ id: it.id });
        });
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [jump, setActive]);

  /* ── Hover preview (mouse only) ────────────────────────────────────── */
  const [preview, setPreview] = useState<MenuItem | null>(null);
  const px = useMotionValue(0), py = useMotionValue(0);
  const spx = useSpring(px, { stiffness: 260, damping: 28 }), spy = useSpring(py, { stiffness: 260, damping: 28 });
  const onRowMove = (e: RPointerEvent, it: MenuItem) => {
    if (e.pointerType !== "mouse" || !it.photo) return;
    px.set(e.clientX + 28);
    py.set(e.clientY - 110);
    if (preview?.id !== it.id) setPreview(it);
  };

  const addItem = useCallback((it: MenuItem, variant?: string, qty = 1) => {
    order.add(it, variant, qty);
    setBump((b) => b + 1);
  }, [order]);

  const sizeOf = (s: MenuSection) => (s.sizes ? s.sizes[sizes[s.id] ?? 0] : undefined);
  const openItem = open ? menuById[open.id] ?? null : null;
  const openSection = openItem ? ALL.find((s) => s.id === openItem.section) ?? null : null;

  const toggleTag = (t: Tag) => setTags((ts) => (ts.includes(t) ? ts.filter((x) => x !== t) : [...ts, t]));
  const reset = () => { setQuery(""); setTags([]); setBudget(BUDGET_MAX); };

  return (
    <div className="bg-cream">
      {/* ── Finder ─────────────────────────────────────────────────── */}
      <div className="border-b border-espresso/10 bg-cream/92 backdrop-blur-xl lg:sticky lg:top-[84px] lg:z-30">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:gap-6">
          <label className="relative lg:w-60 lg:shrink-0 xl:w-72">
            <span className="sr-only">Search the menu</span>
            <IconSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-espresso/50" width={18} height={18} />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: latte, rolex, wings…"
              className="h-12 w-full rounded-full border border-espresso/15 bg-ivory pl-11 pr-4 text-[0.95rem] text-espresso placeholder:text-espresso/40 focus:border-brand-green focus:outline-none"
            />
          </label>
          <div className="no-scrollbar -mx-5 flex min-w-0 gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:flex-1" role="group" aria-label="Filter dishes">
            {TAGS.map(({ id, label, Icon, cls }) => {
              const on = tags.includes(id);
              return (
                <button key={id} type="button" aria-pressed={on} onClick={() => toggleTag(id)}
                  className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm transition ${on ? "border-espresso bg-espresso text-ivory" : "border-espresso/15 bg-ivory text-espresso hover:border-espresso/40"}`}>
                  <Icon width={15} height={15} className={on ? "text-caramel-soft" : cls} />{label}
                </button>
              );
            })}
          </div>
          <label className="flex items-center gap-3 lg:ml-auto lg:w-64 lg:shrink-0 xl:w-80">
            <span className="eyebrow shrink-0 text-[0.6rem] text-muted">Spend up to</span>
            <input
              type="range"
              min={100}
              max={BUDGET_MAX}
              step={50}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              aria-valuetext={budget >= BUDGET_MAX ? "Any amount" : formatPrice(budget) ?? undefined}
              className="opal-range h-2 min-w-0 flex-1"
              style={{ ["--fill" as string]: `${((budget - 100) / (BUDGET_MAX - 100)) * 100}%` }}
            />
            <span className="w-[5.6rem] shrink-0 text-right text-sm font-semibold tabular-nums text-espresso">{budget >= BUDGET_MAX ? "Any" : formatPrice(budget)}</span>
          </label>
        </div>
        <AnimatePresence initial={false}>
          {filtering && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <p className="mx-auto flex max-w-[1440px] items-center gap-3 px-5 pb-3 text-sm text-muted sm:px-8" aria-live="polite">
                <span><strong className="text-espresso">{total}</strong> {total === 1 ? "dish matches" : "dishes match"}</span>
                <button type="button" onClick={reset} className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-espresso underline-offset-4 hover:underline"><IconClose width={14} height={14} />Clear</button>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Phone chapter rail ────────────────────────────────────── */}
      <nav aria-label="Menu chapters" className="sticky top-[76px] z-30 border-b border-espresso/10 bg-cream/95 backdrop-blur-xl sm:top-[84px] lg:hidden">
        <div ref={railRef} className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-2.5">
          <button type="button" onClick={() => { window.scrollTo({ top: (searchRef.current?.getBoundingClientRect().top ?? 0) + scrollY - 140, behavior: reduce ? "auto" : "smooth" }); searchRef.current?.focus({ preventScroll: true }); }}
            aria-label="Search the menu" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-espresso text-ivory"><IconSearch width={17} height={17} /></button>
          <LayoutGroup id="rail">
            {ALL.map((s, k) => {
              const on = k === dial.idx;
              const empty = !counts[s.id];
              return (
                <button key={s.id} data-chip={s.id} type="button" onClick={() => jump(k)} aria-current={on ? "true" : undefined}
                  className={`relative flex h-10 shrink-0 items-center gap-2 rounded-full pl-1 pr-3.5 text-sm transition-opacity ${on ? "text-ivory" : "text-espresso"} ${empty ? "opacity-35" : ""}`}>
                  {on && <motion.span layoutId="rail-pill" className="absolute inset-0 rounded-full bg-espresso" transition={{ duration: 0.4, ease: EASE }} />}
                  <span className="relative h-8 w-8 overflow-hidden rounded-full" style={{ backgroundColor: TONE[s.tone] }}>
                    <Image src={s.hero.src} alt="" fill sizes="32px" className={s.hero.src.includes("-cutout") ? "object-contain p-0.5" : "scale-150 object-cover"} />
                  </span>
                  <span className="relative">{s.short}</span>
                </button>
              );
            })}
          </LayoutGroup>
        </div>
      </nav>

      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 pb-32 pt-10 sm:px-8 lg:grid-cols-[minmax(320px,400px)_1fr] lg:gap-16 lg:pt-14 xl:grid-cols-[430px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-[192px]">
            <MenuDial sections={ALL} active={dial.idx} rotation={dial.rot} counts={counts} from={from} progress={progress} onSelect={jump} />
          </div>
        </aside>

        <div ref={contentRef} className="min-w-0">
          {total === 0 && (
            <div className="rounded-[2rem] bg-ivory px-6 py-20 text-center">
              <p className="font-display text-4xl text-espresso">Nothing matches that.</p>
              <p className="mt-3 text-muted">Try another word, lift the budget, or clear the filters.</p>
              <button type="button" onClick={reset} className="btn btn-dark mt-8"><span>Show the full menu</span></button>
            </div>
          )}
          {view.map((s, k) => (
            <Chapter
              key={s.id}
              section={s}
              index={k}
              size={sizeOf(s)}
              onSize={(i) => setSizes((z) => ({ ...z, [s.id]: i }))}
              query={q}
              register={(el) => { if (el) sectionEls.current.set(s.id, el); else sectionEls.current.delete(s.id); }}
              onOpen={(it, variant) => setOpen({ id: it.id, variant })}
              onAdd={addItem}
              onRowMove={onRowMove}
              onRowLeave={() => setPreview(null)}
            />
          ))}
        </div>
      </div>

      {/* ── Floating photo preview (desktop hover) ─────────────────── */}
      <AnimatePresence>
        {preview?.photo && (
          <motion.div
            key="preview"
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-40 hidden w-64 overflow-hidden rounded-[1.4rem] bg-espresso shadow-[0_30px_60px_-20px_rgb(48_32_22/0.6)] lg:block"
            style={{ x: spx, y: spy }}
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25 }}
          >
            <AnimatePresence initial={false}>
              <motion.div key={preview.id} className="relative aspect-[3/2]" style={{ backgroundColor: TONE[ALL.find((s) => s.id === preview.section)!.tone] }}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Image src={preview.photo.src} alt="" fill sizes="256px" className={preview.photo.src.includes("-cutout") ? "object-contain p-3" : "object-cover"} />
              </motion.div>
            </AnimatePresence>
            <p className="px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory">{preview.name}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <ItemSheet
        item={openItem}
        section={openSection}
        initialVariant={open?.variant}
        onClose={() => { setOpen(null); if (location.hash.startsWith("#item-")) history.replaceState(null, "", location.pathname); }}
        onAdd={(it, v, qty) => { addItem(it, v, qty); setOpen(null); }}
      />

      {/* ── Order cup ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {isClient && order.count > 0 && !trayOpen && (
          <motion.button
            type="button"
            onClick={() => setTrayOpen(true)}
            className="fixed bottom-20 right-4 z-40 flex h-16 items-center gap-3 rounded-full bg-espresso pl-2 pr-5 text-ivory shadow-[0_20px_40px_-12px_rgb(48_32_22/0.6)] md:bottom-6 md:right-6"
            initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }}
            aria-label={`Your order: ${order.count} ${order.count === 1 ? "item" : "items"}, ${formatPrice(order.total)}`}
          >
            <motion.span key={bump} className="relative" initial={bump ? { scale: 1.25, rotate: -8 } : false} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 400, damping: 12 }}>
              <OrderCup fill={Math.min(1, order.count / 8)} />
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-caramel px-1 text-[0.65rem] font-bold text-obsidian">{order.count}</span>
            </motion.span>
            <span className="text-left leading-tight">
              <span className="eyebrow block text-[0.55rem] text-caramel-soft">Your order</span>
              <span className="text-sm font-semibold tabular-nums">{formatPrice(order.total)}</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
      <OrderTray open={trayOpen} onClose={() => setTrayOpen(false)} lines={order.lines} total={order.total} change={order.change} clear={order.clear} />
    </div>
  );
}

/** A little Opal cup that fills as the order grows. */
function OrderCup({ fill }: { fill: number }) {
  const h = 22 * fill;
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="var(--color-ivory)" />
      <defs><clipPath id="cup-clip"><path d="M12 15h20l-2 20a3 3 0 0 1-3 3h-10a3 3 0 0 1-3-3z" /></clipPath></defs>
      <motion.rect x="10" width="26" fill="var(--color-caramel)" clipPath="url(#cup-clip)" initial={false} animate={{ y: 38 - h, height: h + 1 }} transition={{ duration: 0.6, ease: EASE }} />
      <path d="M12 15h20l-2 20a3 3 0 0 1-3 3h-10a3 3 0 0 1-3-3z" fill="none" stroke="var(--color-espresso)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M31.5 19h2.5a3.5 3.5 0 0 1 0 7h-3" fill="none" stroke="var(--color-espresso)" strokeWidth="2" strokeLinecap="round" />
      <path d="M19 8c1.5 1.5-1 3 .5 4.5M24 7c1.5 1.5-1 3 .5 4.5" fill="none" stroke="var(--color-espresso)" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────── */

type ChapterProps = {
  section: MenuSection & { count: number; from: number | null };
  index: number;
  size?: string;
  onSize: (i: number) => void;
  query: string;
  register: (el: HTMLElement | null) => void;
  onOpen: (it: MenuItem, variant?: string) => void;
  onAdd: (it: MenuItem, variant?: string) => void;
  onRowMove: (e: RPointerEvent, it: MenuItem) => void;
  onRowLeave: () => void;
};

function Chapter({ section: s, index, size, onSize, query, register, onOpen, onAdd, onRowMove, onRowLeave }: ChapterProps) {
  const highlights = s.groups.flatMap((g) => g.items).filter((it) => it.photo);
  const isCut = s.hero.src.includes("-cutout");
  const hidden = s.count === 0;
  return (
    <section
      id={s.id}
      ref={register}
      aria-labelledby={`h-${s.id}`}
      hidden={hidden}
      className="scroll-mt-[144px] pb-20 sm:scroll-mt-[152px] lg:scroll-mt-[186px] lg:pb-28"
    >
      {/* Chapter opener */}
      <div className="relative overflow-hidden rounded-[2rem] text-ivory" style={{ backgroundColor: TONE[s.tone] }}>
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_85%_40%,rgb(255_255_255/0.18),transparent_55%)]" />
        <div className="relative grid grid-cols-[1fr_auto] items-start gap-4 p-6 sm:items-center sm:p-9">
          <div className={s.tone === "orange" ? "text-obsidian" : ""}>
            <p className={`eyebrow text-[0.62rem] ${s.tone === "orange" ? "text-obsidian/70" : "text-ivory/75"}`}>Chapter {String(index + 1).padStart(2, "0")} · {s.count} {s.count === 1 ? "item" : "items"}</p>
            <h2 id={`h-${s.id}`} className="font-display mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95]">{s.label}</h2>
            <p className={`mt-3 max-w-md ${s.tone === "orange" ? "text-obsidian/80" : "text-ivory/80"}`}>{s.blurb}</p>
            {s.sizes && (
              <div className={`mt-6 inline-flex rounded-full p-1 ${s.tone === "orange" ? "bg-obsidian/10" : "bg-ivory/15"}`} role="group" aria-label={`Show prices for ${s.sizes.join(" or ")}`}>
                {s.sizes.map((lab, i) => {
                  const on = size === lab;
                  return (
                    <button key={lab} type="button" aria-pressed={on} onClick={() => onSize(i)}
                      className={`relative rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${on ? "text-obsidian" : s.tone === "orange" ? "text-obsidian/70" : "text-ivory/80"}`}>
                      {on && <motion.span layoutId={`size-${s.id}`} className="absolute inset-0 rounded-full bg-ivory" transition={{ duration: 0.35, ease: EASE }} />}
                      <span className="relative">{lab}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <div className="relative aspect-square w-20 sm:w-44 xl:w-56">
            <div className="absolute inset-0 rounded-full border-4 border-ivory/85 sm:border-[6px]" aria-hidden="true" />
            <div className="absolute inset-1 overflow-hidden rounded-full sm:inset-[6px]">
              <Image src={s.hero.src} alt={s.hero.alt} fill sizes="224px" className={isCut ? "object-contain p-3 drop-shadow-[0_14px_14px_rgb(0_0_0/0.3)]" : "scale-[1.3] object-cover"} />
            </div>
          </div>
        </div>
      </div>

      {s.note && (
        <p className="mt-5 rounded-2xl border border-dashed border-espresso/20 bg-ivory px-5 py-4 text-sm text-muted">{s.note}</p>
      )}

      {/* Plates strip */}
      {highlights.length > 1 && !query && (
        <div className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" role="list" aria-label={`${s.label} photos`}>
          {highlights.map((it) => (
            <div role="listitem" key={it.id} className="w-64 shrink-0 snap-start sm:w-72">
              <PlateCard item={it} tone={TONE[s.tone]} size={size} onOpen={() => onOpen(it, size)} onAdd={() => onAdd(it, size)} />
            </div>
          ))}
        </div>
      )}

      {/* Price list */}
      <div className="mt-8 gap-x-12 md:columns-2">
        {s.groups.map((g) => (
          <div key={g.title} className="mb-9 break-inside-avoid">
            <h3 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-green">
              <span className="h-[3px] w-6 rounded-full bg-caramel" aria-hidden="true" />{g.title}
            </h3>
            {g.note && <p className="mt-1.5 text-sm italic text-muted">{g.note}</p>}
            <ul className="mt-2">
              {g.items.map((it) => (
                <Row key={it.id} item={it} size={size} query={query} onOpen={onOpen} onAdd={onAdd} onMove={onRowMove} onLeave={onRowLeave} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function PlateCard({ item, tone, size, onOpen, onAdd }: { item: MenuItem; tone: string; size?: string; onOpen: () => void; onAdd: () => void }) {
  const p = item.photo!;
  const price = item.variants?.find((v) => v.label === size)?.price ?? item.price;
  const wa = waItem(item, size);
  return (
    <article className="group overflow-hidden rounded-[1.4rem] bg-ivory shadow-[0_20px_40px_-30px_rgb(48_32_22/0.5)]">
      <button type="button" onClick={onOpen} className="relative block aspect-[3/2] w-full overflow-hidden" style={{ backgroundColor: tone }} aria-label={`See ${item.name}`} data-cursor="View">
        <Image src={p.src} alt={p.alt} fill sizes="256px" className={`${p.src.includes("-cutout") ? "object-contain p-4" : "object-cover"} transition-transform duration-700 ease-[var(--ease-opal)] group-hover:scale-[1.07]`} />
      </button>
      <div className="flex items-center gap-3 p-4">
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-espresso">{item.name}</p>
          <p className="text-sm text-ember"><RollingPrice value={price} /></p>
        </div>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={`Order ${item.name} on WhatsApp`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-espresso/15 text-brand-green transition hover:bg-brand-green hover:text-ivory">
            <IconWhatsApp width={17} height={17} />
          </a>
        )}
        <AddButton label={item.name} onAdd={onAdd} />
      </div>
    </article>
  );
}

function Row({ item, size, query, onOpen, onAdd, onMove, onLeave }: {
  item: MenuItem; size?: string; query: string;
  onOpen: (it: MenuItem, v?: string) => void; onAdd: (it: MenuItem, v?: string) => void;
  onMove: (e: RPointerEvent, it: MenuItem) => void; onLeave: () => void;
}) {
  const sized = item.variants && size && item.variants.some((v) => v.label === size);
  const p = item.photo;
  return (
    <li id={`item-${item.id}`} className="scroll-mt-48 border-b border-espresso/[0.07] last:border-0" onPointerMove={(e) => onMove(e, item)} onPointerLeave={onLeave}>
      <div className="group flex items-start gap-3 py-3">
        {p && (
          <button type="button" onClick={() => onOpen(item, size)} tabIndex={-1} aria-hidden="true" className="relative mt-0.5 h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-caramel/70 transition group-hover:ring-caramel">
            <Image src={p.src} alt="" fill sizes="44px" className={p.src.includes("-cutout") ? "bg-ivory object-contain p-0.5" : "scale-[1.6] object-cover"} />
          </button>
        )}
        <button type="button" onClick={() => onOpen(item, size)} className="min-w-0 flex-1 text-left">
          <span className="flex items-baseline gap-2">
            <span className="font-medium text-espresso transition-colors group-hover:text-brand-green"><Highlight text={item.name} q={query} /></span>
            <TagIcons tags={item.tags} />
            <span aria-hidden="true" className="mx-1 min-w-4 flex-1 translate-y-[-3px] border-b-2 border-dotted border-espresso/20" />
            <span className="shrink-0 text-right text-[0.95rem] font-semibold tabular-nums text-espresso">
              {sized ? (
                <RollingPrice value={item.variants!.find((v) => v.label === size)!.price} bare />
              ) : item.variants ? (
                <span><span className="mr-1 text-[0.65rem] font-medium uppercase tracking-wide text-muted">from</span>{item.price.toLocaleString("en-KE")}</span>
              ) : (
                item.price.toLocaleString("en-KE")
              )}
            </span>
          </span>
          {item.description && <span className="mt-0.5 block pr-2 text-sm leading-snug text-muted"><Highlight text={item.description} q={query} /></span>}
          {item.variants && !sized && (
            <span className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-espresso/80" aria-hidden="true">
              {item.variants.map((v) => (
                <span key={v.label} className="tabular-nums"><span className="text-muted">{v.label}</span> {v.price.toLocaleString("en-KE")}</span>
              ))}
            </span>
          )}
          <span className="sr-only">. {item.variants ? item.variants.map((v) => `${v.label} ${formatPrice(v.price)}`).join(", ") : formatPrice(item.price)}. View details.</span>
        </button>
        <AddButton label={item.name} onAdd={() => onAdd(item, sized ? size : undefined)} small />
      </div>
    </li>
  );
}

function AddButton({ label, onAdd, small }: { label: string; onAdd: () => void; small?: boolean }) {
  const [done, setDone] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={() => {
        onAdd();
        setDone(true);
        window.clearTimeout(t.current);
        t.current = window.setTimeout(() => setDone(false), 1100);
      }}
      aria-label={`Add ${label} to your order`}
      className={`relative flex shrink-0 items-center justify-center rounded-full transition-colors ${small ? "h-9 w-9" : "h-10 w-10"} ${done ? "bg-brand-green text-ivory" : "bg-caramel text-obsidian hover:bg-espresso hover:text-ivory"}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={done ? "y" : "n"} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }} transition={{ duration: 0.18 }}>
          {done ? <IconCheck width={16} height={16} /> : <IconPlus width={16} height={16} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

/** Price that rolls when it changes (e.g. Single → Double). */
function RollingPrice({ value, bare }: { value: number; bare?: boolean }) {
  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      {!bare && <span className="mr-1">KES</span>}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={value} className="inline-block tabular-nums" initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
          {value.toLocaleString("en-KE")}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Highlight({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<mark className="rounded bg-caramel/40 px-0.5 text-inherit">{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length)}</>;
}
