"use client";

import { useCallback, useEffect, useState } from "react";
import { formatPrice, type MenuItem } from "@/content/menu";
import { siteConfig } from "@/content/site";

export type OrderLine = { key: string; id: string; name: string; variant?: string; price: number; qty: number };

const KEY = "opal-order-v2";

/** The visitor's order list, kept in their own browser only. */
export function useOrder() {
  const [lines, setLines] = useState<OrderLine[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      return Array.isArray(raw) ? (raw as OrderLine[]).filter((l) => l && typeof l.price === "number" && l.qty > 0) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {}
  }, [lines]);

  const add = useCallback((item: MenuItem, variant?: string, qty = 1) => {
    const v = item.variants?.find((x) => x.label === variant) ?? item.variants?.[0];
    const key = `${item.id}|${v?.label ?? ""}`;
    setLines((ls) => {
      const found = ls.find((l) => l.key === key);
      if (found) return ls.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
      return [...ls, { key, id: item.id, name: item.name, variant: v?.label, price: v?.price ?? item.price, qty }];
    });
  }, []);

  const change = useCallback((key: string, d: number) => {
    setLines((ls) => ls.flatMap((l) => (l.key !== key ? [l] : l.qty + d <= 0 ? [] : [{ ...l, qty: l.qty + d }])));
  }, []);

  const clear = useCallback(() => setLines([]), []);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  return { lines, add, change, clear, count, total };
}

/** Plain-text order. Always a request; Opal confirms it. */
export function orderText({ lines, total, name, how, note }: { lines: OrderLine[]; total: number; name?: string; how?: string; note?: string }) {
  const out = [`Hello ${siteConfig.name}, I would like to place an order.`, ""];
  for (const l of lines) out.push(`• Item: ${l.name}${l.variant ? ` (${l.variant})` : ""} | Quantity: ${l.qty} | Price: ${formatPrice(l.price * l.qty)}`);
  out.push("", `Total from the website menu: ${formatPrice(total)}`);
  if (how) out.push(`How: ${how}`);
  if (note?.trim()) out.push(`Note: ${note.trim()}`);
  if (name?.trim()) out.push(`Name: ${name.trim()}`);
  out.push("", "Please confirm availability and delivery or collection options.");
  return out.join("\n");
}
