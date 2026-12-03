"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, type MotionValue } from "motion/react";
import { IconArrowLeft, IconArrowRight } from "@/components/brand/Icons";
import { formatPrice, type MenuSection } from "@/content/menu";
import { TONE } from "./tones";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  sections: MenuSection[];
  active: number;
  /** Accumulated ring rotation in degrees (keeps turns short and continuous). */
  rotation: number;
  counts: Record<string, number>;
  from: Record<string, number | null>;
  progress: MotionValue<number>;
  onSelect: (index: number) => void;
};

/**
 * The Opal dial: the cup ring from Opal's logo, seen from above. Each chapter of
 * the menu sits on the rim; the ring turns so the chapter you're reading is at
 * the top, and the orange arc fills as you read through the menu.
 */
export function MenuDial({ sections, active, rotation, counts, from, progress, onSelect }: Props) {
  const reduce = useReducedMotion();
  const s = sections[active];
  const step = 360 / sections.length;
  const turn = { duration: reduce ? 0 : 0.9, ease: EASE };
  const isCutout = s.hero.src.includes("-cutout");
  const go = (d: number) => onSelect((active + d + sections.length) % sections.length);

  return (
    <div className="select-none">
      <div className="relative mx-auto aspect-square w-full max-w-[430px]">
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          {/* cup handle, as in the logo */}
          <path d="M398 172h4a28 28 0 0 1 0 56h-4" fill="none" stroke="var(--color-caramel)" strokeWidth="10" strokeLinecap="round" />
          <circle cx="200" cy="200" r="172" fill="none" stroke="rgb(8 57 31 / 0.1)" strokeWidth="10" />
          <motion.circle cx="200" cy="200" r="172" fill="none" stroke="var(--color-caramel)" strokeWidth="10" strokeLinecap="round"
            transform="rotate(-90 200 200)" style={{ pathLength: progress }} />
          {Array.from({ length: 60 }, (_, k) => (
            <line key={k} x1="200" y1={k % 5 ? 46 : 40} x2="200" y2="52" stroke="rgb(8 57 31 / 0.22)" strokeWidth={k % 5 ? 1 : 2} transform={`rotate(${k * 6} 200 200)`} />
          ))}
          {/* pointer */}
          <path d="M200 6l-9 14h18z" fill="var(--color-espresso)" />
        </svg>

        {/* Centre plate */}
        <div className="absolute left-1/2 top-1/2 aspect-square w-[54%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full shadow-[inset_0_0_0_6px_rgb(255_255_255/0.85),0_30px_60px_-30px_rgb(48_32_22/0.6)]">
          <AnimatePresence initial={false}>
            <motion.div
              key={s.id}
              className="absolute inset-0"
              style={{ backgroundColor: TONE[s.tone] }}
              initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -40, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 40, scale: 1.15 }}
              transition={{ duration: reduce ? 0.2 : 0.7, ease: EASE }}
            >
              <Image src={s.hero.src} alt="" fill sizes="240px" className={isCutout ? "object-contain p-[12%] drop-shadow-[0_18px_18px_rgb(0_0_0/0.35)]" : "scale-[1.35] object-cover"} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Chapters on the rim */}
        <ul aria-label="Chapter dial">
          {sections.map((sec, k) => {
            const theta = k * step - 90 + rotation;
            const on = k === active;
            const empty = !counts[sec.id];
            const isCut = sec.hero.src.includes("-cutout");
            return (
              <motion.li key={sec.id} className="absolute left-1/2 top-1/2 h-0 w-[43%] origin-left" initial={false} animate={{ rotate: theta }} transition={turn}>
                <motion.button
                  type="button"
                  onClick={() => onSelect(k)}
                  aria-label={`${sec.label}${empty ? " (no matches)" : ""}`}
                  aria-current={on ? "true" : undefined}
                  className={`group absolute right-0 top-0 flex -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full transition-[width,height,opacity,box-shadow] duration-500 ${on ? "h-16 w-16 shadow-[0_0_0_4px_var(--color-caramel),0_12px_28px_-8px_rgb(48_32_22/0.6)]" : "h-11 w-11 shadow-[0_0_0_2px_rgb(255_255_255/0.95),0_8px_18px_-8px_rgb(48_32_22/0.5)] hover:shadow-[0_0_0_3px_var(--color-caramel)]"} ${empty ? "opacity-30" : ""}`}
                  style={{ backgroundColor: TONE[sec.tone] }}
                  initial={false}
                  animate={{ rotate: -theta }}
                  transition={turn}
                >
                  <span className="absolute inset-0 overflow-hidden rounded-full">
                    <Image src={sec.hero.src} alt="" fill sizes="64px" className={isCut ? "object-contain p-1.5" : "scale-150 object-cover"} />
                  </span>
                  <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-espresso px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ivory opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    {sec.short}
                  </span>
                </motion.button>
              </motion.li>
            );
          })}
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <button type="button" onClick={() => go(-1)} aria-label="Previous chapter" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-espresso/20 text-espresso transition hover:bg-espresso hover:text-ivory">
          <IconArrowLeft />
        </button>
        <div className="min-w-0 text-center" aria-live="polite">
          <p className="eyebrow text-[0.62rem] text-ember">Chapter {String(active + 1).padStart(2, "0")} / {sections.length}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={s.id} className="font-display mt-1 truncate text-[2rem] leading-tight text-espresso"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              {s.label}
            </motion.p>
          </AnimatePresence>
          <p className="text-xs text-muted">
            {counts[s.id] ? `${counts[s.id]} ${counts[s.id] === 1 ? "item" : "items"}${from[s.id] != null ? ` · from ${formatPrice(from[s.id])}` : ""}` : "No matches here"}
          </p>
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next chapter" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-espresso text-ivory transition hover:bg-roast">
          <IconArrowRight />
        </button>
      </div>
    </div>
  );
}
