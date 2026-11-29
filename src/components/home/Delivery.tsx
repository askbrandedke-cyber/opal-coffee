import { IconArrowUpRight, IconWhatsApp } from "@/components/brand/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/content/site";
import { waOrder } from "@/lib/wa";

/**
 * Delivery options. WhatsApp is always shown (confirmed). Glovo and Bolt Food
 * buttons appear only once their official Opal store links are configured
 * (content/site.ts → delivery, or NEXT_PUBLIC_GLOVO_URL / NEXT_PUBLIC_BOLT_FOOD_URL).
 */
export function Delivery({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const wa = waOrder();
  const { glovo, boltFood } = siteConfig.delivery;
  const platforms = [
    glovo && { label: "Order on Glovo", href: glovo, cls: "bg-[#ffc244] text-[#00281f]" },
    boltFood && { label: "Order on Bolt Food", href: boltFood, cls: "bg-[#34d186] text-[#0b2a1b]" },
  ].filter(Boolean) as { label: string; href: string; cls: string }[];
  const dark = tone === "dark";

  return (
    <section id="delivery" aria-labelledby="delivery-title" className={`grain relative overflow-hidden ${dark ? "bg-espresso text-ivory" : "bg-vanilla text-espresso"}`}>
      <div aria-hidden="true" className="opal-glow -left-40 -top-32 h-[30rem] w-[30rem] [--glow:0.3]" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal><p className={`eyebrow ${dark ? "text-caramel-soft" : "text-ember"}`}>Delivery & collection</p></Reveal>
          <h2 id="delivery-title" className="font-display text-title mt-4">Your favourite meals, <em className={dark ? "text-caramel-soft" : "text-brand-green"}>just a click away.</em></h2>
          <p className={`text-lede mt-5 max-w-xl ${dark ? "text-ivory/75" : "text-muted"}`}>
            Send your order on WhatsApp and the Opal team will confirm availability, your total and delivery or collection options.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-5 lg:items-stretch">
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full !justify-between !px-7">
              <span className="flex items-center gap-3"><IconWhatsApp width={20} height={20} /><span>Order on WhatsApp</span></span>
              <IconArrowUpRight width={16} height={16} />
            </a>
          )}
          {platforms.map((p) => (
            <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className={`btn w-full !justify-between !px-7 ${p.cls}`}>
              <span>{p.label}</span><IconArrowUpRight width={16} height={16} />
            </a>
          ))}
          <p className={`text-xs ${dark ? "text-ivory/55" : "text-muted"}`}>An order is confirmed only when the Opal team replies.</p>
        </div>
      </div>
    </section>
  );
}
