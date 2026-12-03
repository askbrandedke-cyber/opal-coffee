import type { Metadata } from "next";
import Link from "next/link";
import { IconPhone } from "@/components/brand/Icons";
import { Delivery } from "@/components/home/Delivery";
import { phoneLocal, telUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Order Online: Glovo, Bolt Food & WhatsApp Delivery",
  description: "Order Opal Coffee online for food delivery along Ngong Road and around Nairobi: official Glovo and Bolt Food stores, or WhatsApp 0712 644 444 for collection and delivery.",
  alternates: { canonical: "/order" },
};

export default function OrderPage() {
  const tel = telUrl();
  return (
    <>
      <div className="h-[76px] bg-espresso sm:h-[84px]" aria-hidden="true" />
      <Delivery tone="dark" headingLevel="h1" />
      <section className="bg-cream py-14">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-display text-3xl text-espresso">Prefer to see everything first?</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/menu" className="btn btn-dark"><span>Explore the menu</span></Link>
            <Link href="/offers" className="btn btn-ghost-dark"><span>View weekly offers</span></Link>
            {tel && <a href={tel} className="btn btn-ghost-dark"><IconPhone width={16} height={16} /><span>Call {phoneLocal}</span></a>}
          </div>
        </div>
      </section>
    </>
  );
}
