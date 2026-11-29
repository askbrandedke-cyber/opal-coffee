import type { Metadata } from "next";
import Image from "next/image";
import { MenuBook } from "@/components/menu/MenuBook";
import { PageHero } from "@/components/ui/PageHero";
import { menu, menuPhotos as P, sections } from "@/content/menu";
import { siteConfig, siteUrl, telUrl } from "@/content/site";
import { IconPhone } from "@/components/brand/Icons";

export const metadata: Metadata = {
  title: "Menu & Prices: Coffee, Breakfast, Pizza, Wings & More",
  description: `The full Opal Coffee menu with prices in KES: ${menu.length}+ items from cappuccinos and mojitos to the Opal Breakfast, Rolex, pizza, wings, family platters and cakes. Astrol Petrol Station, Ngong.`,
  alternates: { canonical: "/menu" },
};

function menuJsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${siteConfig.name} Menu`,
    url: `${url}/menu`,
    inLanguage: "en-KE",
    hasMenuSection: sections.map((s) => ({
      "@type": "MenuSection",
      name: s.label,
      description: s.blurb,
      hasMenuItem: s.groups.flatMap((g) =>
        g.items.map((it) => ({
          "@type": "MenuItem",
          name: it.name,
          ...(it.description ? { description: it.description } : {}),
          ...(it.photo ? { image: `${url}${it.photo.src}` } : {}),
          ...(it.tags?.includes("veg") ? { suitableForDiet: "https://schema.org/VegetarianDiet" } : {}),
          offers: (it.variants ?? [{ label: "", price: it.price }]).map((v) => ({
            "@type": "Offer",
            ...(v.label ? { name: v.label } : {}),
            price: v.price,
            priceCurrency: "KES",
          })),
        })),
      ),
    })),
  };
}

export default function MenuPage() {
  const tel = telUrl();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd()).replace(/</g, "\\u003c") }} />
      <PageHero
        eyebrow="The Opal menu"
        lines={["Twelve chapters.", <em key="b" className="opal-text">One perfect cup.</em>]}
        intro={<>From a single espresso at KES 180 to a family platter for four: the whole Opal menu, with prices. Turn the dial, filter by budget, and build your order as you go.</>}
        aside={
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div aria-hidden="true" className="absolute inset-[6%] rounded-full border-[10px] border-caramel" />
            <Image src={P.platter.src} alt={P.platter.alt} width={P.platter.width} height={P.platter.height} preload loading="eager" sizes="(min-width:1024px) 28vw, 70vw" className="absolute left-[12%] top-[18%] w-[76%] drop-shadow-[0_30px_40px_rgb(0_0_0/0.55)]" />
            <Image src={P.cappuccinoCut.src} alt={P.cappuccinoCut.alt} width={P.cappuccinoCut.width} height={P.cappuccinoCut.height} sizes="18vw" className="animate-float absolute -top-[2%] right-[-2%] w-[38%] drop-shadow-[0_24px_30px_rgb(0_0_0/0.55)]" />
            <Image src={P.pizza.src} alt={P.pizza.alt} width={P.pizza.width} height={P.pizza.height} sizes="18vw" className="animate-float absolute -bottom-[4%] -left-[4%] w-[40%] -rotate-12 drop-shadow-[0_24px_30px_rgb(0_0_0/0.55)] [animation-delay:-2s]" />
            <Image src={P.muffin.src} alt={P.muffin.alt} width={P.muffin.width} height={P.muffin.height} sizes="14vw" className="animate-float absolute bottom-[2%] right-[4%] w-[26%] drop-shadow-[0_24px_30px_rgb(0_0_0/0.55)] [animation-delay:-4s]" />
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <a href="#coffee" className="btn btn-primary"><span>Open the menu</span></a>
          {tel && <a href={tel} className="btn btn-ghost-light"><IconPhone width={18} height={18} /><span>Order: {siteConfig.phone?.replace("+254 ", "0")}</span></a>}
        </div>
      </PageHero>
      <div className="bg-brand-green">
        <p className="mx-auto max-w-[1440px] px-5 py-3.5 text-center text-xs uppercase tracking-[0.16em] text-ivory/90 sm:px-8">
          All prices in Kenya shillings · From Opal&apos;s printed menu · Availability may vary by day
        </p>
      </div>
      <section aria-label="Menu">
        <MenuBook />
      </section>
    </>
  );
}
