import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconWhatsApp } from "@/components/brand/Icons";
import { ButtonLink } from "@/components/ui/Button";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { eventTypes } from "@/content/events";
import { waEvent } from "@/lib/wa";

/** Home-page invitation to the Events & Catering page. */
export function EventsTeaser() {
  const shown = eventTypes.slice(0, 4);
  const wa = waEvent();
  return (
    <section aria-labelledby="events-teaser-title" className="bg-vanilla py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><p className="eyebrow text-ember">Events & outside catering</p></Reveal>
            <h2 id="events-teaser-title" className="font-display text-mega mt-5 text-espresso">
              <LineReveal lines={["Celebrate your", <em key="m" className="text-brand-green">special moments.</em>]} />
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lede text-muted">Birthdays, showers, team meetings and family get-togethers at Opal, or great food brought to your venue with our outside catering.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/events" variant="dark" arrow>Plan your event</ButtonLink>
              {wa && <ButtonLink href={wa} external variant="ghost-dark" icon={<IconWhatsApp width={18} height={18} />}>WhatsApp us</ButtonLink>}
            </div>
          </Reveal>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {shown.map((e, i) => (
            <Reveal as="li" key={e.id} delay={i * 0.06}>
              <Link href={`/events#${e.id}`} className="group block overflow-hidden rounded-[1.5rem] bg-ivory">
                <div className="relative aspect-[4/5] overflow-hidden bg-brand-green">
                  <Image src={e.image.src} alt={e.image.alt} fill sizes="(min-width:1024px) 23vw, 46vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent" />
                  <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-ivory">
                    <span className="font-display text-xl leading-tight sm:text-2xl">{e.title}</span>
                    <IconArrowRight width={18} height={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
