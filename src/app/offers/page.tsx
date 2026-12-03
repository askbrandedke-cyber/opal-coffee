import type { Metadata } from "next";
import Image from "next/image";
import { IconWhatsApp } from "@/components/brand/Icons";
import { OffersBrowser } from "@/components/offers/WeeklyOffers";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { assetOrNull } from "@/content/assets";
import { PLATFORM_NOTE } from "@/content/offers";
import { waOrder } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Weekly Offers: Monday Burger & Shake Combo and This Week's Specials",
  description: "Opal Coffee weekly offers along Ngong Road: Monday Burger & Shake Combos at KSh 950, plus this week's specials from KSh 640. Order on WhatsApp 0712 644 444.",
  alternates: { canonical: "/offers" },
};

export default function OffersPage() {
  const wa = waOrder();
  const hero = assetOrNull("offers/chicken-cheese-burger-combo");
  return (
    <>
      <PageHero
        eyebrow="Weekly offers"
        lines={["Make Mondays", <em key="m" className="opal-text">delicious.</em>]}
        intro="Burger & Shake Combos every Monday, plus this week's specials. Great food, great value, great moments."
        aside={hero ? (
          <div className="relative mx-auto aspect-[3/4] w-3/4 max-w-sm overflow-hidden rounded-[2rem] ring-4 ring-caramel lg:w-full">
            <Image src={hero.src} alt={hero.alt} fill preload loading="eager" sizes="(min-width:1024px) 28vw, 70vw" className="object-cover" />
          </div>
        ) : undefined}
      >
        {wa && <ButtonLink href={wa} external icon={<IconWhatsApp width={18} height={18} />}>Order on WhatsApp</ButtonLink>}
      </PageHero>
      <section aria-label="Current offers" className="bg-cream">
        <OffersBrowser />
        <p className="mx-auto max-w-[1440px] px-5 pb-16 text-xs text-muted sm:px-8">{PLATFORM_NOTE} Offers run while stocks last; prices in Kenya shillings.</p>
      </section>
    </>
  );
}
