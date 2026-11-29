import type { Metadata } from "next";
import Image from "next/image";
import { IconWhatsApp } from "@/components/brand/Icons";
import { EventsBody } from "@/components/events/EventsBody";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { media } from "@/content/media";
import { waEvent } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Events & Outside Catering in Ngong",
  description:
    "Celebrate at Opal Coffee in Ngong Town: birthdays, baby and bridal showers, corporate meetings, group dining and anniversaries. Outside catering for offices, parties and family celebrations. Enquire online or on WhatsApp 0712 644 444.",
  alternates: { canonical: "/events" },
};

const hero = media("/images/menu/platter-cutout.webp", "Opal sharing platter with beef, pilau, chapati, wings and fruit");

export default function EventsPage() {
  const wa = waEvent();
  return (
    <>
      <PageHero
        eyebrow="Events & catering"
        lines={["Celebrate your special", <em key="m" className="opal-text">moments at Opal Coffee.</em>]}
        intro="Birthdays, showers, meetings and get-togethers in Ngong Town, or Opal's food brought to your venue with outside catering."
        aside={<Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} preload loading="eager" sizes="(min-width:1024px) 30vw, 80vw" className="mx-auto w-5/6 max-w-md drop-shadow-[0_40px_60px_rgb(0_0_0/0.55)] lg:w-full" />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#enquire" arrow>Plan your event</ButtonLink>
          {wa && <ButtonLink href={wa} external variant="ghost-light" icon={<IconWhatsApp width={18} height={18} />}>WhatsApp us</ButtonLink>}
        </div>
      </PageHero>
      <EventsBody />
    </>
  );
}
