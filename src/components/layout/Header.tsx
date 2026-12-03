"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { IconBag, IconDirections, IconPhone, IconPin, IconWhatsApp } from "@/components/brand/Icons";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { directionsUrl, navigation, phoneLocal, siteConfig, telUrl } from "@/content/site";
import { waGeneral } from "@/lib/wa";

const EASE = [0.22, 1, 0.36, 1] as const;
const LOGO = { src: "/images/opal/branding/logo.webp", w: 387, h: 282 };

/** Original Opal Coffee logo (never redrawn). Sits on ivory so its green lettering stays legible. */
export function Logo({ className = "h-11 w-auto" }: { className?: string }) {
  return <Image src={LOGO.src} alt="Opal Coffee: The Perfect Cup." width={LOGO.w} height={LOGO.h} priority className={className} />;
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const dropRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => { setOpen(false); toggleRef.current?.focus(); }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) { setLastPath(pathname); setOpen(false); setDrop(false); }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const all = [toggleRef.current!, ...Array.from(panelRef.current.querySelectorAll<HTMLElement>("a,button"))];
        const i = all.indexOf(document.activeElement as HTMLElement);
        const next = e.shiftKey ? (i <= 0 ? all.length - 1 : i - 1) : i === all.length - 1 ? 0 : i + 1;
        e.preventDefault();
        all[next]?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; clearTimeout(t); document.removeEventListener("keydown", onKey); };
  }, [open, close]);

  // Close the services drop-down on outside click / Escape.
  useEffect(() => {
    if (!drop) return;
    const onDown = (e: PointerEvent) => { if (!dropRef.current?.contains(e.target as Node)) setDrop(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setDrop(false); dropRef.current?.querySelector("button")?.focus(); } };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [drop]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]));
  const wa = waGeneral();
  const tel = telUrl();
  const desktopNav = navigation.filter((n) => n.href !== "/");

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`border-b transition-[background,box-shadow] duration-500 ${scrolled || open ? "border-espresso/10 bg-cream/95 shadow-[0_10px_30px_-20px_rgb(48_32_22/0.4)] backdrop-blur-xl" : "border-transparent bg-cream"}`}>
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-[84px] sm:px-8">
          <Link href="/" aria-label="Opal Coffee home" className="relative z-10 shrink-0 rounded-sm">
            <Logo className="h-[3.6rem] w-auto sm:h-[4.4rem]" />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-6 text-[0.74rem] font-semibold uppercase tracking-[0.13em] text-espresso/80 2xl:gap-8">
              {desktopNav.map((item) => (
                <li key={item.href} ref={item.children ? dropRef : undefined} className="relative">
                  {item.children ? (
                    <>
                      <button type="button" aria-expanded={drop} aria-controls="services-menu" onClick={() => setDrop((d) => !d)}
                        className={`nav-link flex items-center gap-1.5 py-2 font-semibold uppercase tracking-[0.13em] transition-colors hover:text-espresso ${isActive(item.href) ? "text-espresso" : ""}`}>
                        {item.label}
                        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={`transition-transform ${drop ? "rotate-180" : ""}`}><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                      </button>
                      <AnimatePresence>
                        {drop && (
                          <motion.div id="services-menu" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.22, ease: EASE }}
                            className="absolute left-1/2 top-full mt-3 w-[34rem] -translate-x-1/2 rounded-[1.5rem] bg-white p-3 normal-case tracking-normal shadow-[0_30px_60px_-20px_rgb(48_32_22/0.35)] ring-1 ring-espresso/10">
                            <ul className="grid grid-cols-2 gap-1">
                              {item.children.map((c) => (
                                <li key={c.href}>
                                  <Link href={c.href} onClick={() => setDrop(false)} className="block rounded-2xl px-4 py-3 transition hover:bg-cream focus-visible:bg-cream">
                                    <span className="block text-[0.95rem] font-semibold text-espresso">{c.label}</span>
                                    {c.note && <span className="text-xs font-normal text-muted">{c.note}</span>}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <Link href={item.href} onClick={() => setDrop(false)} className="mt-1 block rounded-2xl bg-brand-green px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white">All services</Link>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href} className="nav-link py-2 transition-colors hover:text-espresso" aria-current={isActive(item.href) ? "page" : undefined}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2 sm:gap-3">
            <Link href="/order" className="btn btn-primary !min-h-11 !px-4 !text-[0.7rem] sm:!px-5">
              <IconBag width={16} height={16} />
              <span>Order online</span>
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="flex h-11 items-center gap-3 rounded-full border border-espresso/20 pl-4 pr-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-espresso xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => (open ? close() : setOpen(true))}
            >
              <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span className={`absolute left-0 top-0.5 h-px w-5 bg-current transition-transform duration-500 ${open ? "translate-y-[4px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0.5 left-0 h-px w-5 bg-current transition-transform duration-500 ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-x-0 bottom-0 top-[76px] -z-10 flex flex-col overflow-y-auto bg-cream px-6 pb-10 pt-6 text-espresso sm:top-[84px] xl:hidden"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: EASE }}
          >
            <nav aria-label="Mobile">
              <ul className="divide-y divide-espresso/10">
                {navigation.map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: EASE, delay: 0.04 * i }}>
                    <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex items-baseline justify-between py-3 font-display text-[1.9rem] leading-tight aria-[current=page]:text-brand-green">
                      {item.label}
                    </Link>
                    {item.children && (
                      <ul className="-mt-1 grid grid-cols-2 gap-x-4 gap-y-1 pb-4">
                        {item.children.map((c) => (
                          <li key={c.href}><Link href={c.href} className="block py-1.5 text-sm text-muted hover:text-espresso">{c.label}</Link></li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-4 pt-8">
              <p className="flex items-start gap-3 text-sm text-muted">
                <IconPin className="mt-0.5 shrink-0 text-caramel" />
                <span>{siteConfig.location.displayAddress}<br /><OpenStatus className="mt-1 text-espresso" /></span>
              </p>
              <Link href="/order" className="btn btn-primary w-full"><IconBag width={18} height={18} /><span>Order online</span></Link>
              <div className="grid grid-cols-3 gap-2">
                {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark !min-h-11 !px-2 !text-[0.62rem]"><IconWhatsApp width={16} height={16} /><span>WhatsApp</span></a>}
                {tel && <a href={tel} className="btn btn-ghost-dark !min-h-11 !px-2 !text-[0.62rem]" aria-label={`Call ${phoneLocal}`}><IconPhone width={16} height={16} /><span>Call</span></a>}
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark !min-h-11 !px-2 !text-[0.62rem]"><IconDirections width={16} height={16} /><span>Directions</span></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
