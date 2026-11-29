import type { ComponentType, SVGProps } from "react";
import { IconChili, IconLeaf, IconSmile, IconSnow, IconStar, IconUsers } from "@/components/brand/Icons";
import type { Tag } from "@/content/menu";

export const TAGS: { id: Tag; label: string; Icon: ComponentType<SVGProps<SVGSVGElement>>; cls: string }[] = [
  { id: "signature", label: "Opal signatures", Icon: IconStar, cls: "text-ember" },
  { id: "veg", label: "Vegetarian", Icon: IconLeaf, cls: "text-brand-green" },
  { id: "spicy", label: "Spicy", Icon: IconChili, cls: "text-[#c0392b]" },
  { id: "iced", label: "Iced", Icon: IconSnow, cls: "text-[#1f6f9a]" },
  { id: "shareable", label: "To share", Icon: IconUsers, cls: "text-brand-mocha" },
  { id: "kids", label: "Kids", Icon: IconSmile, cls: "text-brand-mocha" },
];

const byId = Object.fromEntries(TAGS.map((t) => [t.id, t]));

/** Small inline icons after a dish name. */
export function TagIcons({ tags }: { tags?: Tag[] }) {
  if (!tags?.length) return null;
  return (
    <span className="inline-flex shrink-0 items-center gap-1 align-middle">
      {tags.filter((t) => t !== "kids" && t !== "hot").map((t) => {
        const d = byId[t];
        return <d.Icon key={t} width={15} height={15} className={d.cls} aria-label={d.label} role="img" aria-hidden={undefined} />;
      })}
    </span>
  );
}

export function TagBadges({ tags, className = "" }: { tags: Tag[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="About this dish">
      {tags.filter((t) => byId[t]).map((t) => {
        const d = byId[t];
        return (
          <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-espresso/15 bg-ivory px-3 py-1 text-xs text-espresso">
            <d.Icon width={14} height={14} className={d.cls} />{d.label}
          </li>
        );
      })}
    </ul>
  );
}
