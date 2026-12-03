import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconWhatsApp } from "@/components/brand/Icons";
import { EnquireButton, EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { LineReveal, MaskReveal, Reveal } from "@/components/ui/Reveal";
import { firstAsset } from "@/content/assets";
import { photo, stage } from "@/content/media";
import { menuPhotos as P } from "@/content/menu";
import { whatsappUrl } from "@/content/site";
import { serviceOpener } from "@/lib/enquiry";

export const metadata: Metadata = {
  title: "Events & Celebrations: Birthday & Baby Shower Venue in Nairobi",
  description:
    "Celebrate at Opal Coffee along Ngong Road: birthdays, baby showers, graduations, anniversaries, family gatherings and corporate get-togethers, with halal food, great coffee and custom cakes. Enquire online or on WhatsApp 0712 644 444.",
  alternates: { canonical: "/events" },
};

const occasions = ["Graduation celebrations", "Family gatherings", "Anniversaries", "Private celebrations", "Corporate gatherings", "Networking events", "Other special occasions"];

export default function EventsPage() {
  const party = firstAsset(["events/celebration"], photo("black-forest-cake-detail", "Black forest cake with cherries from Opal Coffee"));
  const shower = photo("caramel-layer-cake", "Caramel layer cake slice, a favourite for showers and celebrations");
  const mocktails = stage("mojito-lineup", "Four Opal mojitos in red, green, blue and orange");
  const gather = P.platter3;
  const wa = whatsappUrl(serviceOpener("event"));

  return (
    <>
      <PageHero
        eyebrow="Events & celebrations"
        lines={["Every occasion deserves", <em key="m" className="opal-text">a special place.</em>]}
        intro="Birthdays, baby showers, graduations and get-togethers along Ngong Road, with great food, amazing coffee and a warm welcome."
        aside={<Image src={P.platter.src} alt={P.platter.alt} width={P.platter.width} height={P.platter.height} preload loading="eager" sizes="(min-width:1024px) 30vw, 80vw" className="mx-auto w-5/6 max-w-md drop-shadow-[0_40px_60px_rgb(0_0_0/0.55)] lg:w-full" />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <EnquireButton service="birthday">Plan your celebration</EnquireButton>
          {wa && <ButtonLink href={wa} external variant="ghost-light" icon={<IconWhatsApp width={18} height={18} />}>WhatsApp us</ButtonLink>}
        </div>
      </PageHero>

      {/* B · Birthdays: image-led split */}
      <section id="birthday" aria-labelledby="birthday-title" className="scroll-mt-20 bg-cream py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:col-span-5">
            <Image src={party.src} alt={party.alt} fill sizes="(min-width:1024px) 38vw, 92vw" className="object-cover" />
          </MaskReveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal><p className="eyebrow text-ember">Birthday celebrations</p></Reveal>
            <h2 id="birthday-title" className="font-display text-mega mt-5 text-espresso"><LineReveal lines={["Make your birthday", <em key="s" className="text-brand-green">special.</em>]} /></h2>
            <Reveal delay={0.1}>
              <p className="text-lede mt-6 text-muted">Celebrate another year of beautiful memories with great food, amazing coffee and the welcoming atmosphere of Opal Coffee. Bring your friends and family together for a memorable celebration.</p>
              <p className="mt-4 text-sm text-muted">Tell us the date, guests, cake requirements and any special requests.</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <EnquireButton service="birthday">Plan your birthday</EnquireButton>
              <Link href="/services#cakes" className="btn btn-ghost-dark"><span>Custom birthday cakes</span><IconArrowRight width={16} height={16} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* C · Baby showers: reversed, softer palette */}
      <section id="baby-shower" aria-labelledby="shower-title" className="scroll-mt-20 bg-vanilla py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <Reveal><p className="eyebrow text-ember">Baby showers</p></Reveal>
            <h2 id="shower-title" className="font-display text-mega mt-5 text-espresso"><LineReveal lines={["Celebrate beautiful", <em key="b" className="text-brand-green">new beginnings.</em>]} /></h2>
            <Reveal delay={0.1}>
              <p className="text-lede mt-6 text-muted">Create meaningful memories with your loved ones in a warm, elegant setting. Opal Coffee welcomes baby shower celebrations with delicious food, thoughtful hospitality and a comfortable atmosphere.</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-9"><EnquireButton service="baby-shower">Plan your baby shower</EnquireButton></Reveal>
          </div>
          <div className="order-1 grid grid-cols-2 gap-4 lg:order-2 lg:col-span-6">
            <MaskReveal className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[2rem]">
              <Image src={shower.src} alt={shower.alt} fill sizes="(min-width:1024px) 24vw, 45vw" className="object-cover" />
            </MaskReveal>
            <MaskReveal from="right" className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[2rem] bg-brand-green">
              <Image src={mocktails.src} alt={mocktails.alt} fill sizes="(min-width:1024px) 24vw, 45vw" className="object-cover" />
            </MaskReveal>
          </div>
        </div>
      </section>

      {/* D · Events & special occasions: full-bleed band with occasion list */}
      <section id="occasions" aria-labelledby="occasions-title" className="grain relative scroll-mt-20 overflow-hidden bg-espresso text-white">
        <div className="absolute inset-0 opacity-30">
          <Image src={gather.src} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/90 to-espresso/50" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32">
          <div className="max-w-2xl">
            <Reveal><p className="eyebrow text-caramel-soft">Events & special occasions</p></Reveal>
            <h2 id="occasions-title" className="font-display text-mega mt-5"><LineReveal lines={["Every occasion deserves", <em key="p" className="text-caramel-soft">a special place.</em>]} /></h2>
            <Reveal delay={0.1}><p className="text-lede mt-6 text-white/80">From intimate gatherings to professional celebrations, Opal Coffee offers a welcoming environment for bringing people together over great food and memorable experiences.</p></Reveal>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Occasions we welcome">
            {occasions.map((o) => <li key={o} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/90">{o}</li>)}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <EnquireButton service="event">Enquire about your event</EnquireButton>
            <Link href="/services#catering" className="btn btn-ghost-light"><span>Or cater it at your venue</span><IconArrowRight width={16} height={16} /></Link>
          </div>
          <p className="mt-6 max-w-xl text-xs text-white/50">Availability, seating and arrangements are confirmed by the Opal team for each enquiry.</p>
        </div>
      </section>

      <section id="enquire" aria-label="Celebration enquiry form" className="scroll-mt-20 bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <EnquiryForm initial="birthday" services={["birthday", "baby-shower", "event", "cake", "catering"]} title="Plan your celebration" />
        </div>
      </section>
    </>
  );
}
