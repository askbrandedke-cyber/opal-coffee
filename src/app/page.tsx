import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WeeklyOffers } from "@/components/offers/WeeklyOffers";
import { DrinkShowcase } from "@/components/home/DrinkShowcase";
import { FoodEditorial } from "@/components/home/FoodEditorial";
import { Delivery } from "@/components/home/Delivery";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { MeetingsTeaser } from "@/components/home/MeetingsTeaser";
import { SocialGallery } from "@/components/home/SocialGallery";
import { FindUs } from "@/components/home/FindUs";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: { absolute: "Opal Coffee | Coffee Shop & Halal Restaurant along Ngong Road, Nairobi" },
  description:
    "Opal Coffee, Astrol Petrol Station along Ngong Road: specialty coffee, halal food, weekly offers, food delivery on Glovo & Bolt Food, custom cakes, birthdays, baby showers, meetings and outside catering. Open daily 6 AM – 10 PM.",
  alternates: { canonical: "/" },
};

/** Home flow: hero → offers → food & coffee → delivery → services → meetings → venue → location → contact. */
export default function Home() {
  return (
    <>
      <Hero />
      <WeeklyOffers />
      <DrinkShowcase />
      <FoodEditorial />
      <Delivery />
      <ServicesShowcase />
      <MeetingsTeaser />
      <SocialGallery />
      <FindUs />
      <FinalCta />
    </>
  );
}
