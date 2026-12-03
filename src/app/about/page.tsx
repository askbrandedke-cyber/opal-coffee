import type { Metadata } from "next";
import Image from "next/image";
import { CoffeeOrbit, OpalStroke } from "@/components/brand/Brand";
import { IconDirections } from "@/components/brand/Icons";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { DrawOnView, LineReveal, MaskReveal, Reveal } from "@/components/ui/Reveal";
import { cutout, photo, stage } from "@/content/media";
import { directionsUrl, showPlaceholders, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us: Coffee, Halal Food & Hospitality in Ngong Town",
  description: "About Opal Coffee Limited, a coffee shop and halal restaurant at Astrol Petrol Station in Ngong Town: quality coffee, freshly prepared food, warm hospitality, meetings and celebrations.",
  alternates: { canonical: "/about" },
};

/**
 * ───────────────────────────────────────────────────────────────────────────
 *  STORY COPY: EDITABLE
 *  Written only from verified facts (name, address, menu, Opal's own photos,
 *  the slogan on Opal's plates). Waiting for management (never invented):
 *    • Founding year, founder / team story, what inspired the name
 *    • Interior, exterior and team photography
 *  Add them by editing CHAPTERS below (and `FOUNDED` once confirmed).
 * ───────────────────────────────────────────────────────────────────────────
 */
const FOUNDED: string | null = null; // e.g. "2023"

const CHAPTERS = [
  {
    n: "01", eyebrow: "The name", title: ["A gem is something", <em key="a">you find.</em>],
    body: "An opal holds light inside it: easy to miss from a distance, impossible to forget up close. That's the feeling we want Opal Coffee to have, on the first floor of Astrol Petrol Station in Ngong Town, and always worth the stop.",
    img: photo("croissant-and-tea", "A croissant and a glass mug of milky tea on a wooden table"),
  },
  {
    n: "02", eyebrow: "Quality coffee", title: ["“The Perfect Cup”", <em key="b">is a promise.</em>],
    body: "It's printed on every Opal plate and saucer, and it's the standard behind every espresso we pull, every latte poured with a heart and every pot of African tea.",
    img: stage("latte", "A caffe latte with heart latte art on an Opal Coffee saucer"),
  },
  {
    n: "03", eyebrow: "Good food", title: ["Breakfast to", <em key="c">family platters.</em>],
    body: "The Opal Breakfast and fluffy pancakes for slow mornings. Stews, grills, biryani and pilau for proper lunches. Pizza, wings and cake for when the conversation runs long. All halal and freshly prepared in our kitchen.",
    img: photo("ugali-stew-wide", "Ugali with beef stew and greens from above"),
  },
  {
    n: "04", eyebrow: "Hospitality", title: ["Come as a guest,", <em key="d">leave as a regular.</em>],
    body: "Good hospitality is in the small things: a warm welcome, a table that's ready, and a team that remembers how you take your coffee. Whether you stay five minutes or the whole afternoon, we want you to feel looked after.",
    img: photo("pancake-stack-2", "Pancake stack with chocolate drizzle served at Opal"),
  },
  {
    n: "05", eyebrow: "Community & celebrations", title: ["A place for", <em key="e">your moments.</em>],
    body: "Breakfast meetings, catch-ups with friends, birthdays, showers and family get-togethers. Opal is a place for the people of Ngong to gather, and when the party is elsewhere, our outside catering brings the food to you.",
    img: photo("black-forest-cake-detail", "Black forest cake with cherries, ready for a celebration"),
  },
];

export default function StoryPage() {
  const plate = cutout("black-forest-cake", "Black Forest cake with cherries");
  return (
    <>
      <PageHero
        eyebrow="About us"
        lines={["Good food. Great coffee.", <em key="t" className="opal-text">Warm welcomes.</em>]}
        intro={<>{siteConfig.legalName} is a coffee shop and restaurant at {siteConfig.location.streetAddress}, {siteConfig.location.locality}{FOUNDED ? `, serving guests since ${FOUNDED}` : ""}. Here&apos;s what we&apos;re about.</>}
      />

      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] space-y-28 px-5 sm:space-y-40 sm:px-8">
          {CHAPTERS.map((c, i) => (
            <article key={c.n} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <MaskReveal from={i % 2 ? "right" : "left"} className={`relative aspect-[4/5] overflow-hidden ${i === 1 ? "rounded-t-full rounded-b-[2rem]" : "rounded-[2rem]"}`}>
                  <Image src={c.img.src} alt={c.img.alt} fill sizes="(min-width:1024px) 45vw, 92vw" className="object-cover" />
                </MaskReveal>
              </div>
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                <Reveal><p className="eyebrow text-ember">{c.n} · {c.eyebrow}</p></Reveal>
                <h2 className="font-display text-title mt-5 text-espresso"><LineReveal lines={c.title} /></h2>
                <DrawOnView className="mt-5 w-48"><OpalStroke /></DrawOnView>
                <Reveal delay={0.1}><p className="text-lede mt-6 text-muted">{c.body}</p></Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-espresso py-24 text-ivory sm:py-32">
        <CoffeeOrbit className="absolute -right-24 -top-24 h-96 w-96 text-ivory/10" text="NGONG TOWN · ASTROL PETROL STATION · FIRST FLOOR · " />
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal><p className="eyebrow text-caramel-soft">06 · The place</p></Reveal>
            <h2 className="font-display text-mega mt-5"><LineReveal lines={["Right here in", <em key="n" className="opal-text">Ngong Town.</em>]} /></h2>
            <Reveal delay={0.1}>
              <p className="text-lede mt-6 max-w-xl text-ivory/75">
                You&apos;ll find us on the first floor of Astrol Petrol Station in Ngong Town, open daily from 6 AM to 10 PM.
                Easy to reach whether you&apos;re driving through, on your way home, or meeting friends in town.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={directionsUrl} icon={<IconDirections width={18} height={18} />}>Get Directions</ButtonLink>
              <ButtonLink href="/menu" variant="ghost-light" arrow>Explore the Menu</ButtonLink>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="mx-auto w-3/4 max-w-sm lg:col-span-5 lg:w-full">
            <Image src={plate.src} alt={plate.alt} width={plate.width} height={plate.height} sizes="(min-width:1024px) 30vw, 70vw" className="animate-float drop-shadow-[0_40px_60px_rgb(0_0_0/0.6)]" />
          </Reveal>
        </div>
      </section>

      {showPlaceholders && (
        <section className="bg-vanilla py-16">
          <div className="mx-auto max-w-3xl rounded-[2rem] border-2 border-dashed border-caramel/60 p-10 text-center">
            <p className="eyebrow text-ember">Content gap · preview only</p>
            <p className="mt-4 font-display text-3xl text-espresso">Founder & team story, opening year, and photos of the space</p>
            <p className="mt-3 text-muted">Supply these and add them to this page — nothing has been invented in their place.</p>
          </div>
        </section>
      )}
    </>
  );
}
