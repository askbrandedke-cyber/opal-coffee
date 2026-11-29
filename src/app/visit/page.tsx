import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight, IconClock, IconDirections, IconMail, IconPhone, IconPin, IconWhatsApp } from "@/components/brand/Icons";
import { ButtonLink } from "@/components/ui/Button";
import { MapFacade } from "@/components/ui/MapFacade";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { OpeningHours, hoursSummary } from "@/components/ui/OpeningHours";
import { CopyPlusCode } from "@/components/visit/CopyPlusCode";
import { cutout } from "@/content/media";
import { directionsUrl, mapsPlaceUrl, phoneLocal, plusCodeUrl, siteConfig, telUrl } from "@/content/site";
import { waGeneral } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Visit Us: Directions, Hours & Contact",
  description: "Find Opal Coffee, a restaurant and coffee shop in Ngong Town: Astrol Petrol Station, First Floor, Kajiado County, near Zambia Stage. Directions, opening hours, phone and WhatsApp 0712 644 444.",
  alternates: { canonical: "/visit" },
};

export default function VisitPage() {
  const l = siteConfig.location;
  const tel = telUrl();
  const wa = waGeneral();
  const latte = cutout("latte", "Café latte on an Opal Coffee saucer");

  const faqs = [
    { q: "Where exactly is Opal Coffee?", a: `Inside ${l.streetAddress}, ${l.locality}. Search for plus code ${l.plusCodeShort} or tap “Get Directions” for the exact spot.` },
    ...(l.nearbyLandmark ? [{ q: "Is there a landmark nearby?", a: `Yes. Opal is near ${l.nearbyLandmark} in Ngong Town. If you're coming by matatu, ${l.nearbyLandmark} is the stage to ask for.` }] : []),
    { q: "Make sure you're heading to the right Astrol", a: "There's more than one Astrol station around Nairobi. Opal is on the first floor of the Astrol station in Ngong Town, Kajiado County. Our directions link uses the exact location so you won't end up at a different Astrol." },
    { q: "Can I see the menu before I come?", a: "Yes. The full menu with prices in KES is online, and you can send your order on WhatsApp before you arrive." },
    { q: "Do you host events or do outside catering?", a: "Yes. We host birthdays, showers, meetings and group meals, and we cater outside events. See the Events & Catering page or WhatsApp us." },
    { q: "What are the opening hours?", a: hoursSummary() },
  ];

  return (
    <>
      <PageHero
        eyebrow="Visit Opal"
        lines={["Come and", <em key="g" className="opal-text">visit us.</em>]}
        intro={<><span className="text-ivory">{l.displayAddress}</span>{l.nearbyLandmark && <> · near {l.nearbyLandmark}</>}</>}
        aside={<Image src={latte.src} alt={latte.alt} width={latte.width} height={latte.height} preload loading="eager" sizes="(min-width:1024px) 28vw, 70vw" className="mx-auto w-2/3 max-w-sm drop-shadow-[0_40px_60px_rgb(0_0_0/0.6)] lg:w-full" />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={directionsUrl} icon={<IconDirections width={18} height={18} />}>Get Directions</ButtonLink>
          <ButtonLink href={mapsPlaceUrl} variant="ghost-light" icon={<IconArrowUpRight width={16} height={16} />}>Open in Google Maps</ButtonLink>
        </div>
      </PageHero>

      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7"><MapFacade className="aspect-[4/3] w-full lg:h-full lg:min-h-[34rem] lg:aspect-auto" /></Reveal>
          <div className="grid gap-6 lg:col-span-5">
            <Reveal className="rounded-[2rem] bg-ivory p-8 shadow-[0_24px_50px_-36px_rgb(5_36_23/0.5)]">
              <h2 className="eyebrow flex items-center gap-2 text-ember"><IconPin width={16} height={16} />Address</h2>
              <address className="mt-4 not-italic"><span className="block text-sm font-semibold uppercase tracking-[0.12em] text-muted">{siteConfig.legalName}</span><span className="mt-1 block font-display text-3xl leading-tight text-espresso">{l.streetAddress}<br />{l.locality}, {l.region}</span></address>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <CopyPlusCode code={l.plusCode} />
                <a href={plusCodeUrl} target="_blank" rel="noopener noreferrer" className="nav-link text-sm text-muted">What&apos;s a plus code?</a>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="rounded-[2rem] bg-ivory p-8 shadow-[0_24px_50px_-36px_rgb(5_36_23/0.5)]">
              <h2 className="eyebrow flex items-center gap-2 text-ember"><IconClock width={16} height={16} />Hours</h2>
              <div className="mt-4"><OpeningHours /></div>
            </Reveal>
            <Reveal delay={0.16} className="rounded-[2rem] bg-espresso p-8 text-ivory">
              <h2 className="eyebrow text-caramel-soft">Get in touch</h2>
              <ul className="mt-4 space-y-3">
                {tel && <li><a href={tel} className="nav-link inline-flex items-center gap-3"><IconPhone className="text-caramel-soft" />Call {phoneLocal}</a></li>}
                {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer" className="nav-link inline-flex items-center gap-3"><IconWhatsApp className="text-caramel-soft" />WhatsApp {phoneLocal}</a></li>}
                {siteConfig.email && <li><a href={`mailto:${siteConfig.email}`} className="nav-link inline-flex items-center gap-3"><IconMail className="text-caramel-soft" />{siteConfig.email}</a></li>}
                <li><Link href="/contact" className="nav-link inline-flex items-center gap-3"><IconMail className="text-caramel-soft" />Send us a message</Link></li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-vanilla py-20 sm:py-28" aria-labelledby="faq-title">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="font-display text-title text-espresso">Good to <em>know.</em></h2>
          </div>
          <div className="divide-y divide-espresso/15 border-y border-espresso/15 lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group py-2">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-2xl text-espresso [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-espresso/20 text-xl transition-transform duration-500 group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-5 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
