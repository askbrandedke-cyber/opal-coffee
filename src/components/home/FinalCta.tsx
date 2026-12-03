import Image from "next/image";
import { CoffeeOrbit } from "@/components/brand/Brand";
import { IconDirections, IconPhone, IconWhatsApp } from "@/components/brand/Icons";
import { waGeneral } from "@/lib/wa";
import { ButtonLink } from "@/components/ui/Button";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { cutout } from "@/content/media";
import { directionsUrl, phoneLocal, telUrl } from "@/content/site";

const plate = cutout("latte-croissant", "Latte and croissant on an Opal Coffee plate");

export function FinalCta() {
  const wa = waGeneral();
  const tel = telUrl();
  return (
    <section id="contact-booking" aria-labelledby="final-title" className="grain relative isolate overflow-hidden bg-obsidian py-28 text-ivory sm:py-36 lg:py-44">
      <div aria-hidden="true" className="opal-glow left-1/2 top-1/2 h-[50rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 [--glow:0.30]" />
      <CoffeeOrbit className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 text-ivory/10" text="SEE YOU AT OPAL · THE PERFECT CUP · " />
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 id="final-title" className="font-display text-hero">
            <LineReveal lines={["Great taste.", "Great moments.", <em key="s" className="opal-text">Great offers!</em>]} />
          </h2>
          <Reveal delay={0.25}><p className="text-lede mt-8 max-w-xl text-white/70">Book a table for a celebration, plan a meeting, order a cake or just say hello. Call or WhatsApp <a href={tel ?? undefined} className="text-white underline-offset-4 hover:underline">{phoneLocal}</a>, open daily 6 AM – 10 PM.</p></Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/services#enquire" arrow>Make an enquiry</ButtonLink>
            {wa && <ButtonLink href={wa} external variant="ghost-light" icon={<IconWhatsApp width={18} height={18} />}>WhatsApp us</ButtonLink>}
            {tel && <ButtonLink href={tel} variant="ghost-light" icon={<IconPhone width={18} height={18} />}>Call {phoneLocal}</ButtonLink>}
            <ButtonLink href={directionsUrl} variant="ghost-light" icon={<IconDirections width={18} height={18} />}>Get Directions</ButtonLink>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="mx-auto w-3/4 max-w-sm lg:col-span-4 lg:w-full">
          <Image src={plate.src} alt={plate.alt} width={plate.width} height={plate.height} sizes="(min-width:1024px) 28vw, 70vw" className="animate-float drop-shadow-[0_40px_60px_rgb(0_0_0/0.6)]" />
        </Reveal>
      </div>
    </section>
  );
}
