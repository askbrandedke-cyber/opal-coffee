import Image from "next/image";
import { IconStar, IconWhatsApp } from "@/components/brand/Icons";
import { formatPrice, sections, signatures } from "@/content/menu";
import { waItem } from "@/lib/wa";
import { TONE } from "./tones";

/** "Opal signatures": dishes chosen by management (content/menu.ts → signatureIds). */
export function Signatures() {
  if (!signatures.length) return null;
  return (
    <section aria-labelledby="sig-title" className="grain relative overflow-hidden bg-obsidian text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-2 text-caramel-soft"><IconStar width={14} height={14} />Opal signatures</p>
            <h2 id="sig-title" className="font-display text-title mt-4">The dishes we&apos;re <em className="text-caramel-soft">known for.</em></h2>
          </div>
          <p className="max-w-sm text-ivory/65">From the Signature Breakfast and Signature Pizza pages of Opal&apos;s menu.</p>
        </div>
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {signatures.map((it) => {
            const sec = sections.find((s) => s.id === it.section)!;
            const img = it.photo ?? sec.hero;
            const wa = waItem(it);
            const price = it.variants ? `${formatPrice(it.variants[0].price)}${it.variants.length > 1 ? ` – ${it.variants[it.variants.length - 1].price.toLocaleString("en-KE")}` : ""}` : formatPrice(it.price);
            return (
              <li key={it.id} className="group flex w-72 shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-espresso ring-1 ring-ivory/10 sm:w-auto">
                <a href={`#item-${it.id}`} className="relative block aspect-[4/3] overflow-hidden" style={{ backgroundColor: TONE[sec.tone] }} aria-label={`See ${it.name}`}>
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 24vw, (min-width:640px) 45vw, 288px" className={`${img.src.includes("-cutout") ? "object-contain p-5" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.06]`} />
                  <span className="absolute left-3 top-3 rounded-full bg-caramel px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-obsidian">{sec.short}</span>
                </a>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl leading-tight">{it.name}</h3>
                    <p className="shrink-0 pt-1 text-sm font-semibold text-caramel-soft">{price}</p>
                  </div>
                  {it.description && <p className="mt-2 line-clamp-3 flex-1 text-sm text-ivory/65">{it.description}</p>}
                  {wa && (
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 !min-h-11 !text-[0.7rem]">
                      <IconWhatsApp width={16} height={16} /><span>Order on WhatsApp</span>
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
