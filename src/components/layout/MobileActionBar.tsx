"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { IconBag, IconDirections, IconWhatsApp } from "@/components/brand/Icons";
import { directionsUrl } from "@/content/site";
import { waGeneral } from "@/lib/wa";

const item = "flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full text-[0.68rem] font-bold uppercase tracking-[0.14em]";

/**
 * Phones: a discreet sticky ORDER | CONTACT | DIRECTIONS bar (appears after the
 * first screen, hides near the footer and on form-heavy pages).
 * Desktop: a small floating WhatsApp button (not on the menu, which has its own order list).
 */
export function MobileActionBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 600;
      // Hide while an input is focused so the bar never covers a form field.
      const typing = document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement || document.activeElement instanceof HTMLSelectElement;
      // …and while an enquiry/contact form is on screen.
      const form = document.querySelector("#enquire form, main form");
      const r = form?.getBoundingClientRect();
      const formInView = r ? r.top < window.innerHeight && r.bottom > 0 : false;
      setShow(y > window.innerHeight * 0.6 && !nearEnd && !typing && !formInView);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onScroll);
    document.addEventListener("focusout", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); document.removeEventListener("focusin", onScroll); document.removeEventListener("focusout", onScroll); };
  }, [pathname]);

  const wa = waGeneral();
  const onMenu = pathname.startsWith("/menu");
  const onOrder = pathname.startsWith("/order");

  return (
    <>
      <AnimatePresence>
        {show && !onOrder && (
          <motion.nav aria-label="Quick actions" className="fixed inset-x-3 bottom-3 z-40 md:hidden"
            initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <div className="flex gap-1 rounded-full bg-espresso/95 p-1.5 shadow-[0_20px_50px_-15px_rgb(0_0_0/0.6)] backdrop-blur-xl">
              <Link href="/order" className={`${item} bg-caramel text-espresso`}><IconBag width={16} height={16} />Order</Link>
              {wa && <a href={wa} target="_blank" rel="noopener noreferrer" data-context="action-bar" className={`${item} text-white`}><IconWhatsApp width={16} height={16} />Contact</a>}
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" data-context="action-bar" className={`${item} text-white`}><IconDirections width={16} height={16} />Directions</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      {wa && !onMenu && (
        <a href={wa} target="_blank" rel="noopener noreferrer" data-context="floating" aria-label="Chat with Opal Coffee on WhatsApp"
          className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white shadow-[0_18px_40px_-12px_rgb(0_107_64/0.6)] ring-4 ring-white/70 transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel md:flex">
          <IconWhatsApp width={24} height={24} />
        </a>
      )}
    </>
  );
}
