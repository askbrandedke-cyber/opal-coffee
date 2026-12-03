import { IconArrowUpRight, IconDirections, IconPhone, IconPin, IconWhatsApp } from "@/components/brand/Icons";
import { ButtonLink } from "@/components/ui/Button";
import { MapFacade } from "@/components/ui/MapFacade";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { OpenStatus } from "@/components/ui/OpenStatus";
import Image from "next/image";
import { firstAsset } from "@/content/assets";
import { menuPhotos } from "@/content/menu";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { directionsUrl, mapsPlaceUrl, phoneLocal, siteConfig, telUrl } from "@/content/site";
import { waGeneral } from "@/lib/wa";

export function FindUs() {
  const l = siteConfig.location;
  const tel = telUrl();
  const wa = waGeneral();
  const venue = firstAsset(["interior/counter", "outdoor/terrace", "food/chicken-breast-and-eggs"], menuPhotos.latteCroissant);
  return (
    <section id="visit" aria-labelledby="find-title" className="grain relative overflow-hidden bg-roast text-ivory">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-vanilla/10 to-transparent" />
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal><p className="eyebrow text-caramel-soft">Visit Opal Coffee</p></Reveal>
          <h2 id="find-title" className="font-display text-mega mt-5"><LineReveal lines={["Find us in", <em key="s">Ngong Town.</em>]} /></h2>
          <Reveal delay={0.15}>
            <dl className="mt-10 space-y-6 border-t border-ivory/15 pt-8">
              <div className="flex gap-4">
                <dt><IconPin className="mt-1 text-caramel-soft" /><span className="sr-only">Address</span></dt>
                <dd>
                  <span className="block text-ivory">{l.streetAddress}</span>
                  <span className="text-white/65">{l.locality}, {l.region}, {l.country}</span>
                  {l.nearbyLandmark && <span className="block text-sm text-ivory/50">Near {l.nearbyLandmark}</span>}
                </dd>
              </div>
              {tel && (
                <div className="flex gap-4">
                  <dt><IconPhone className="mt-1 text-caramel-soft" /><span className="sr-only">Phone</span></dt>
                  <dd className="flex flex-wrap gap-x-5 gap-y-1">
                    <a href={tel} className="nav-link text-ivory">{phoneLocal}</a>
                    {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="nav-link inline-flex items-center gap-1.5 text-ivory/80"><IconWhatsApp width={16} height={16} />WhatsApp</a>}
                  </dd>
                </div>
              )}
            </dl>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={directionsUrl} icon={<IconDirections width={18} height={18} />}>Get Directions</ButtonLink>
            <ButtonLink href={mapsPlaceUrl} variant="ghost-light" icon={<IconArrowUpRight width={16} height={16} />}>Open in Google Maps</ButtonLink>
          </Reveal>
          <p className="mt-6 text-xs text-ivory/50">Plus code {l.plusCode}. Directions go to Opal&apos;s exact location at Astrol Petrol Station.</p>
        </div>
        <div className="grid gap-6 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-5">
            <Reveal delay={0.05} className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] sm:col-span-2 sm:aspect-auto">
              <Image src={venue.src} alt={venue.alt} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 38vw, 92vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.1} className="sm:col-span-3">
              <MapFacade className="aspect-[4/3] w-full" />
            </Reveal>
          </div>
          <Reveal delay={0.15} className="rounded-[1.75rem] border border-ivory/12 bg-obsidian/35 p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h3 className="eyebrow text-caramel-soft">Opening hours</h3><OpenStatus className="text-sm text-white/80" /></div>
            <OpeningHours tone="dark" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
