import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@/components/brand/Icons";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { firstAsset } from "@/content/assets";
import { photo, stage } from "@/content/media";
import { menuPhotos as P } from "@/content/menu";

/** Home: services & celebrations as an editorial mosaic (each tile a different size and role). */
export function ServicesShowcase() {
  const cake = firstAsset(["cakes/celebration-cake"], photo("black-forest-cake-detail", "Black forest cake with cherries from Opal Coffee"));
  const tiles = [
    { href: "/services#catering", kicker: "Outside catering", title: "Exceptional catering, wherever you celebrate.", cta: "Request a catering quote", img: P.platter, contain: true, cls: "sm:col-span-2 lg:col-span-7 lg:row-span-2 bg-brand-green text-white", h: "min-h-[24rem] lg:min-h-[36rem]" },
    { href: "/services#cakes", kicker: "Customised cakes · 24 hrs notice", title: "Made for your special moments.", cta: "Order a custom cake", img: cake, cls: "lg:col-span-5 bg-espresso text-white", h: "min-h-[17rem]" },
    { href: "/events#birthday", kicker: "Birthdays", title: "Make your birthday special.", cta: "Plan your birthday", img: photo("caramel-layer-cake", "Caramel layer cake slice at Opal Coffee"), cls: "lg:col-span-5 bg-caramel text-espresso", h: "min-h-[17rem]" },
    { href: "/events#baby-shower", kicker: "Baby showers", title: "Celebrate beautiful new beginnings.", cta: "Plan your baby shower", img: stage("mojito-lineup", "Opal mojitos in four colours"), cls: "lg:col-span-6 bg-white text-espresso", h: "min-h-[15rem]" },
    { href: "/events#occasions", kicker: "Events & occasions", title: "Every occasion deserves a special place.", cta: "Enquire about your event", img: P.platter3, cls: "sm:col-span-2 lg:col-span-6 bg-white text-espresso", h: "min-h-[15rem]" },
  ];
  return (
    <section aria-labelledby="services-title" className="bg-vanilla py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><p className="eyebrow text-ember">Services & celebrations</p></Reveal>
            <h2 id="services-title" className="font-display text-mega mt-5 text-espresso"><LineReveal lines={["For every", <em key="m" className="text-brand-green">great moment.</em>]} /></h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lede text-muted">Outside catering, custom cakes, birthdays, baby showers and special occasions, with delicious halal cuisine and warm hospitality.</p>
            <Link href="/services" className="nav-link mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-espresso">All services <IconArrowRight width={16} height={16} /></Link>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {tiles.map((t, i) => (
            <Reveal as="li" key={t.href} delay={i * 0.05} className={`group relative overflow-hidden rounded-[2rem] ${t.cls}`}>
              <Link href={t.href} className={`relative flex h-full flex-col justify-end p-7 sm:p-9 ${t.h}`}>
                <div className={`absolute ${t.contain ? "inset-y-6 right-[-8%] w-[70%]" : "inset-y-0 right-0 w-1/2"} overflow-hidden ${t.contain ? "" : "[mask-image:linear-gradient(to_left,black_55%,transparent)]"}`}>
                  <Image src={t.img.src} alt={t.img.alt} fill sizes="(min-width:1024px) 30vw, 50vw" className={`${t.contain ? "object-contain drop-shadow-[0_30px_40px_rgb(0_0_0/0.35)]" : "object-cover"} transition-transform duration-[1.2s] ease-[var(--ease-opal)] group-hover:scale-[1.06]`} />
                </div>
                <div className="relative max-w-[60%] sm:max-w-[55%]">
                  <p className="eyebrow text-[0.6rem] opacity-80">{t.kicker}</p>
                  <h3 className="font-display mt-3 text-[clamp(1.7rem,2.6vw,2.6rem)] leading-[1.02]">{t.title}</h3>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">{t.cta}<IconArrowRight width={15} height={15} className="transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
