import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Discover } from "@/components/home/Discover";
import { SpecialOffers } from "@/components/home/SpecialOffers";
import { DrinkShowcase } from "@/components/home/DrinkShowcase";
import { FoodEditorial } from "@/components/home/FoodEditorial";
import { Delivery } from "@/components/home/Delivery";
import { EventsTeaser } from "@/components/home/EventsTeaser";
import { Ritual } from "@/components/home/Ritual";
import { Moments } from "@/components/home/Moments";
import { Testimonials } from "@/components/home/Testimonials";
import { SocialGallery } from "@/components/home/SocialGallery";
import { FindUs } from "@/components/home/FindUs";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: { absolute: "Opal Coffee Ngong | Coffee Shop & Restaurant in Ngong Town" },
  description:
    "Opal Coffee is a coffee shop and restaurant in Ngong Town (Astrol Petrol Station, First Floor): breakfast, coffee, full meals, pizza and cakes, WhatsApp ordering, events and outside catering. Call 0712 644 444.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <SpecialOffers />
      <Discover />
      <DrinkShowcase />
      <FoodEditorial />
      <Delivery />
      <EventsTeaser />
      <Ritual />
      <Moments />
      <Testimonials />
      <SocialGallery />
      <FindUs />
      <FinalCta />
    </>
  );
}
