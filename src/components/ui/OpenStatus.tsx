"use client";

import { useSyncExternalStore } from "react";
import { hoursLine, openState } from "@/content/site";

const sub = (cb: () => void) => { const t = setInterval(cb, 30_000); return () => clearInterval(t); };
const snap = () => openState().label ?? "";

/** "Open now · until 10:00 pm" in Africa/Nairobi time. Server render shows the daily hours instead. */
export function OpenStatus({ className = "" }: { className?: string }) {
  const label = useSyncExternalStore(sub, snap, () => "");
  const open = label.startsWith("Open");
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden="true" className={`relative flex h-2 w-2 ${label ? "" : "opacity-0"}`}>
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#46d27f] opacity-60 motion-reduce:hidden" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-[#46d27f]" : "bg-caramel"}`} />
      </span>
      <span>{label || hoursLine}</span>
      {label && hoursLine && <span className="opacity-60">· {hoursLine}</span>}
    </span>
  );
}
