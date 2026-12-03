import Image from "next/image";
import { IconArrowUpRight, IconWhatsApp } from "@/components/brand/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { firstAsset } from "@/content/assets";
import { menuPhotos } from "@/content/menu";
import { siteConfig } from "@/content/site";
import { waOrder } from "@/lib/wa";

/**
 * "Your Opal Favourites, Delivered." Links straight to Opal's official Glovo and
 * Bolt Food storefronts (content/site.ts → delivery) and WhatsApp. No internal
 * checkout, and no delivery fees or times are stated: each platform shows its own.
 */
export function Delivery({ tone = "dark", headingLevel = "h2" }: { tone?: "dark" | "light"; headingLevel?: "h1" | "h2" }) {
  const wa = waOrder();
  const { glovo, boltFood } = siteConfig.delivery;
  const dark = tone === "dark";
  const H = headingLevel;
  const photo = firstAsset(["food/chicken-strips-and-fries", "offers/chicken-cheese-burger-combo"], menuPhotos.wrapStrip);

  const channels = [
    glovo && { key: "glovo", name: "Glovo", label: "Order on Glovo", href: glovo, text: "Opal's official Glovo store.", cls: "bg-[#ffc244] text-[#00281f] hover:bg-[#ffd36e]", dot: "bg-[#00a082]" },
    boltFood && { key: "bolt", name: "Bolt Food", label: "Order on Bolt Food", href: boltFood, text: "Opal's official Bolt Food store.", cls: "bg-[#34d186] text-[#0b2a1b] hover:bg-[#5ddc9f]", dot: "bg-[#0b2a1b]" },
  ].filter(Boolean) as { key: string; name: string; label: string; href: string; text: string; cls: string; dot: string }[];

  return (
    <section id="order" aria-labelledby="delivery-title" className={`grain relative scroll-mt-20 overflow-hidden ${dark ? "bg-espresso text-white" : "bg-vanilla text-espresso"}`}>
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-14">
        <Reveal className="relative order-2 lg:order-1 lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 36vw, 92vw" className="object-cover" />
          </div>
          <p className={`absolute -bottom-4 right-4 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] shadow-lg ${dark ? "bg-caramel text-espresso" : "bg-brand-green text-white"}`}>Home · Office · On the go</p>
        </Reveal>
        <div className="order-1 lg:order-2 lg:col-span-7">
          <Reveal><p className={`eyebrow ${dark ? "text-caramel-soft" : "text-ember"}`}>Order online</p></Reveal>
          <H id="delivery-title" className="font-display text-mega mt-4">Your Opal favourites, <em className={dark ? "text-caramel-soft" : "text-brand-green"}>delivered.</em></H>
          <p className={`text-lede mt-5 max-w-xl ${dark ? "text-white/75" : "text-muted"}`}>
            Enjoy your favourite Opal Coffee meals from the comfort of your home or office. Order conveniently through Glovo or Bolt Food.
          </p>
          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {channels.map((c) => (
              <li key={c.key}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" data-context="delivery" aria-label={`${c.label} (opens in a new tab)`}
                  className={`group flex h-full flex-col justify-between gap-6 rounded-[1.5rem] p-6 transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel ${c.cls}`}>
                  <span className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-2xl font-extrabold tracking-tight"><span className={`h-2.5 w-2.5 rounded-full ${c.dot}`} aria-hidden="true" />{c.name}</span>
                    <IconArrowUpRight width={20} height={20} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold uppercase tracking-[0.14em]">{c.label}</span>
                    <span className="mt-1 block text-sm opacity-80">{c.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" data-context="delivery" className={`mt-3 flex items-center justify-between gap-4 rounded-[1.5rem] border p-5 transition ${dark ? "border-white/15 hover:bg-white/5" : "border-espresso/15 hover:bg-white"}`}>
              <span className="flex items-center gap-3"><IconWhatsApp width={22} height={22} className="text-caramel" /><span><span className="block font-semibold">Order on WhatsApp</span><span className={`text-sm ${dark ? "text-white/60" : "text-muted"}`}>Collection, eat-in or delivery arranged directly with Opal</span></span></span>
              <IconArrowUpRight width={18} height={18} />
            </a>
          )}
          <p className={`mt-5 text-xs ${dark ? "text-white/50" : "text-muted"}`}>Delivery fees, times and prices are set and shown by each platform. In-store offers may not apply to delivery orders.</p>
        </div>
      </div>
    </section>
  );
}
