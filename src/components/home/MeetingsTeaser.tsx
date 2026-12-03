import Image from "next/image";
import { IconArrowRight, IconDirections } from "@/components/brand/Icons";
import { ButtonLink } from "@/components/ui/Button";
import { LineReveal, MaskReveal, Reveal } from "@/components/ui/Reveal";
import { firstAsset } from "@/content/assets";
import { menuPhotos as P } from "@/content/menu";
import { directionsUrl } from "@/content/site";

/** Home: Opal as a business-friendly destination. No unconfirmed amenities (Wi-Fi, rooms) are claimed. */
export function MeetingsTeaser() {
  const img = firstAsset(["meetings/work-session", "interior/dining-room", "food/steak-and-eggs"], P.latteCroissant);
  return (
    <section aria-labelledby="meet-title" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <MaskReveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:col-span-6">
          <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 45vw, 92vw" className="object-cover" />
        </MaskReveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal><p className="eyebrow text-ember">Meetings & workspaces</p></Reveal>
          <h2 id="meet-title" className="font-display text-mega mt-5 text-espresso"><LineReveal lines={["Your next meeting", <em key="m" className="text-brand-green">starts here.</em>]} /></h2>
          <Reveal delay={0.1}><p className="text-lede mt-6 text-muted">An inviting space for business conversations, fresh ideas and meaningful connections: client consultations, freelance work sessions, team catch-ups and relaxed coffee meetings.</p></Reveal>
          <Reveal delay={0.15} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/services#enquire-meeting" variant="dark" icon={<IconArrowRight width={16} height={16} />}>Plan your next meeting</ButtonLink>
            <ButtonLink href={directionsUrl} variant="ghost-dark" icon={<IconDirections width={16} height={16} />}>Visit Opal Coffee</ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
