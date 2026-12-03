import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconCheck, IconDirections } from "@/components/brand/Icons";
import { EnquireButton, EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { LineReveal, MaskReveal, Reveal } from "@/components/ui/Reveal";
import { firstAsset } from "@/content/assets";
import { photo } from "@/content/media";
import { menuPhotos as P } from "@/content/menu";
import { directionsUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Services: Outside Catering, Custom Cakes & Business Meetings in Ngong",
  description:
    "Outside catering in Ngong and Nairobi with halal cuisine, customised celebration cakes (order 24 hours ahead), and a business-friendly coffee shop in Ngong Town for meetings and work sessions. Enquire online or on WhatsApp.",
  alternates: { canonical: "/services" },
};

const cateringFor = ["Corporate functions", "Office lunches", "Private parties", "Family gatherings", "Business events", "Special celebrations"];
const meetingsFor = ["Business meetings", "Client consultations", "Freelance work sessions", "Informal team discussions", "Professional networking", "Relaxed coffee meetings"];

export default function ServicesPage() {
  const cake = firstAsset(["cakes/celebration-cake"], photo("black-forest-cake-detail", "Black forest cake with cherries and chocolate curls, made at Opal Coffee"));
  const cake2 = photo("caramel-layer-cake", "Slice of caramel layer cake at Opal Coffee");
  const meetA = firstAsset(["meetings/work-session", "interior/dining-room"], firstAsset(["food/steak-and-eggs"], P.latteCroissant));
  const meetB = firstAsset(["interior/booths"], firstAsset(["food/chicken-breast-and-eggs"], P.latte));

  return (
    <>
      <PageHero
        eyebrow="Our services"
        lines={["More than coffee.", <em key="m" className="opal-text">Hospitality, your way.</em>]}
        intro="Outside catering, customised cakes, celebrations and a welcoming place to meet: everything Opal Coffee can do for you, with delicious halal cuisine and professional hospitality."
      >
        <nav aria-label="Services on this page" className="flex flex-wrap gap-2">
          {[["#catering", "Outside Catering"], ["#cakes", "Customised Cakes"], ["#meetings", "Meetings & Workspaces"], ["/events", "Celebrations"]].map(([h, l]) => (
            <a key={h} href={h} className="rounded-full border border-white/25 px-4 py-2 text-sm text-white/85 transition hover:bg-white hover:text-espresso">{l}</a>
          ))}
        </nav>
      </PageHero>

      {/* A · Outside catering: immersive full-width */}
      <section id="catering" aria-labelledby="catering-title" className="grain relative scroll-mt-20 overflow-hidden bg-brand-green text-white">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal><p className="eyebrow text-caramel-soft">A · Outside catering</p></Reveal>
            <h2 id="catering-title" className="font-display text-mega mt-5"><LineReveal lines={["Exceptional catering.", <em key="w" className="text-caramel-soft">Wherever you celebrate.</em>]} /></h2>
            <Reveal delay={0.1}>
              <p className="text-lede mt-6 max-w-xl text-white/80">
                Bring the Opal Coffee experience to your next event. Our outside catering service is designed for corporate functions, private gatherings, celebrations and special occasions, with delicious halal cuisine and professional hospitality.
              </p>
            </Reveal>
            <ul className="mt-8 grid max-w-xl gap-x-6 gap-y-3 sm:grid-cols-2" aria-label="Suitable occasions">
              {cateringFor.map((c) => (
                <li key={c} className="flex items-center gap-3 text-white/90"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-caramel text-espresso"><IconCheck width={13} height={13} /></span>{c}</li>
              ))}
            </ul>
            <Reveal delay={0.15} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <EnquireButton service="catering">Request a catering quote</EnquireButton>
              <p className="text-sm text-white/60">Menus and quotes are tailored to your event.</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative mx-auto aspect-square w-full max-w-xl lg:col-span-6">
            <div aria-hidden="true" className="absolute inset-[3%] rounded-full border-[10px] border-caramel" />
            <Image src={P.platter.src} alt={P.platter.alt} width={P.platter.width} height={P.platter.height} sizes="(min-width:1024px) 40vw, 90vw" className="absolute left-[8%] top-[14%] w-[84%] drop-shadow-[0_40px_50px_rgb(0_0_0/0.45)]" />
          </Reveal>
        </div>
      </section>

      {/* E · Customised cakes: editorial split with the 24-hour rule beside the button */}
      <section id="cakes" aria-labelledby="cakes-title" className="scroll-mt-20 bg-cream py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="grid grid-cols-5 gap-4 lg:col-span-6">
            <MaskReveal className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-[2rem]">
              <Image src={cake.src} alt={cake.alt} fill sizes="(min-width:1024px) 28vw, 55vw" className="object-cover" />
            </MaskReveal>
            <MaskReveal from="right" className="relative col-span-2 mt-16 aspect-[3/4] self-start overflow-hidden rounded-t-full rounded-b-[2rem]">
              <Image src={cake2.src} alt={cake2.alt} fill sizes="(min-width:1024px) 18vw, 36vw" className="object-cover" />
            </MaskReveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal><p className="eyebrow text-ember">E · Customised celebration cakes</p></Reveal>
            <h2 id="cakes-title" className="font-display text-mega mt-5 text-espresso"><LineReveal lines={["Made for your", <em key="s" className="text-brand-green">special moments.</em>]} /></h2>
            <Reveal delay={0.1}>
              <p className="text-lede mt-6 max-w-xl text-muted">
                Make your celebration even more memorable with a customised cake from Opal Coffee. Enquire about cakes for birthdays, baby showers and other special occasions. Tell us your flavour, servings, theme and message, and we&apos;ll confirm what&apos;s possible.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <EnquireButton service="cake" className="shrink-0 whitespace-nowrap">Order a custom cake</EnquireButton>
              <p className="flex items-center gap-3 rounded-2xl border-2 border-caramel bg-white px-4 py-3 text-sm font-medium text-espresso">
                <span className="shrink-0 whitespace-nowrap rounded-full bg-caramel px-2.5 py-0.5 text-xs font-bold">24 HRS</span>
                Orders must be placed at least 24 hours in advance.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Meetings & workspaces */}
      <section id="meetings" aria-labelledby="meetings-title" className="scroll-mt-20 bg-espresso py-24 text-white sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal><p className="eyebrow text-caramel-soft">Meetings & workspaces</p></Reveal>
              <h2 id="meetings-title" className="font-display text-mega mt-5"><LineReveal lines={["Your next meeting", <em key="h" className="text-caramel-soft">starts here.</em>]} /></h2>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-lede text-white/75">An inviting space for business conversations, fresh ideas and meaningful connections, with great coffee and a full menu from 6 AM.</p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-12">
            <MaskReveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:col-span-7">
              <Image src={meetA.src} alt={meetA.alt} fill sizes="(min-width:640px) 55vw, 92vw" className="object-cover" />
            </MaskReveal>
            <div className="flex flex-col gap-4 sm:col-span-5">
              <MaskReveal from="right" className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                <Image src={meetB.src} alt={meetB.alt} fill sizes="(min-width:640px) 38vw, 92vw" className="object-cover" />
              </MaskReveal>
              <ul className="grid flex-1 grid-cols-2 gap-x-4 gap-y-3 rounded-[2rem] bg-white/5 p-6 text-sm ring-1 ring-white/10" aria-label="Ideal for">
                {meetingsFor.map((m) => <li key={m} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-caramel" aria-hidden="true" />{m}</li>)}
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <EnquireButton service="meeting">Plan your next meeting</EnquireButton>
            <ButtonLink href={directionsUrl} variant="ghost-light" icon={<IconDirections width={18} height={18} />}>Visit Opal Coffee</ButtonLink>
          </div>
        </div>
      </section>

      {/* Celebrations bridge */}
      <section aria-labelledby="celebrate-title" className="bg-vanilla py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <h2 id="celebrate-title" className="font-display text-title text-espresso lg:col-span-5">Birthdays, baby showers & <em className="text-brand-green">special occasions.</em></h2>
          <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            {[["/events#birthday", "Birthday celebrations", "Make your birthday special"], ["/events#baby-shower", "Baby showers", "Celebrate new beginnings"], ["/events#occasions", "Private events", "Graduations, anniversaries & more"]].map(([h, t, s]) => (
              <li key={h}>
                <Link href={h} className="group flex h-full flex-col justify-between gap-6 rounded-[1.5rem] bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
                  <span><span className="block font-display text-2xl text-espresso">{t}</span><span className="mt-1 block text-sm text-muted">{s}</span></span>
                  <IconArrowRight width={18} height={18} className="text-caramel transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="enquire" aria-label="Service enquiry form" className="scroll-mt-20 bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <EnquiryForm initial="catering" services={["catering", "cake", "meeting", "birthday", "baby-shower", "event"]} title="Tell us what you're planning" />
        </div>
      </section>
    </>
  );
}
