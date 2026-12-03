"use client";

import { useSyncExternalStore } from "react";
import { nairobiNow, type Day } from "@/content/site";

const BUILD = nairobiNow();
const key = () => {
  const n = nairobiNow();
  return `${n.date}|${n.day}|${Math.floor(n.minutes / 5)}`;
};
const sub = (cb: () => void) => {
  const t = setInterval(cb, 60_000);
  return () => clearInterval(t);
};

/** Today's date, weekday and minute in Africa/Nairobi; refreshed on the client every minute. */
export function useNairobiNow(): { date: string; day: Day; ready: boolean } {
  const k = useSyncExternalStore(sub, key, () => `${BUILD.date}|${BUILD.day}|ssr`);
  const [date, day, tag] = k.split("|");
  return { date, day: day as Day, ready: tag !== "ssr" };
}
