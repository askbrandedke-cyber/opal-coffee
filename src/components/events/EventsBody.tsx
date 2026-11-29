"use client";

import Image from "next/image";
import { useState } from "react";
import { IconArrowRight, IconCheck, IconWhatsApp } from "@/components/brand/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { cateringFor, cateringImage, eventTypes } from "@/content/events";
import { EVENT_TYPES, WHERE } from "@/lib/enquiry";
import { waCatering, waEvent } from "@/lib/wa";
import { EnquiryForm } from "./EnquiryForm";

const typeFor: Record<string, (typeof EVENT_TYPES)[number]> = {
  birthday: "Birthday celebration", "baby-shower": "Baby shower", "bridal-shower": "Bridal shower", corporate: "Corporate meeting",
  private: "Private party", "group-dining": "Group dining", anniversary: "Anniversary",
};

export function EventsBody() {
  const [preset, setPreset] = useState<{ where?: string; eventType?: string; nonce: number }>();
  const enquire = (where: string, eventType?: string) => {
    setPreset({ where, eventType, nonce: Date.now() });
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => document.getElementById("eq-name")?.focus({ preventScroll: true }), 700);
  };

  return (
    <>
      {/* Event types */}
      <section aria-labelledby="types-title" className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal><p className="eyebrow text-ember">Celebrations at Opal</p></Reveal>
            <h2 id="types-title" className="font-display text-title mt-4 text-espresso">A table for every <em className="text-brand-green">occasion.</em></h2>
            <p className="text-lede mt-5 text-muted">Tell us the date, the number of guests and what you have in mind. We&apos;ll suggest food, drinks and a set-up to match.</p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {eventTypes.map((e, i) => {
              const wa = waEvent(typeFor[e.id]);
              return (
                <Reveal as="li" key={e.id} delay={(i % 4) * 0.05} id={e.id} className="flex scroll-mt-28 flex-col overflow-hidden rounded-[1.75rem] bg-ivory shadow-[0_24px_50px_-36px_rgb(5_36_23/0.5)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-brand-green">
                    <Image src={e.image.src} alt={e.image.alt} fill sizes="(min-width:1280px) 24vw, (min-width:640px) 45vw, 92vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-[1.75rem] leading-tight text-espresso">{e.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{e.text}</p>
                    <div className="mt-5 flex items-center gap-2">
                      <button type="button" onClick={() => enquire(WHERE[0], typeFor[e.id])} className="btn btn-dark !min-h-11 flex-1 !px-4 !text-[0.7rem]">
                        <span>Booking enquiry</span><IconArrowRight width={14} height={14} />
                      </button>
                      {wa && (
                        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp Opal about ${e.title.toLowerCase()}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-caramel text-obsidian transition hover:bg-espresso hover:text-ivory">
                          <IconWhatsApp width={18} height={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Plan CTA */}
      <section className="grain relative overflow-hidden bg-brand-green text-ivory">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-6 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-none">Plan your event with us.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => enquire(WHERE[0])} className="btn btn-primary"><span>Start an enquiry</span><IconArrowRight width={16} height={16} /></button>
            {waEvent() && <a href={waEvent()!} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light"><IconWhatsApp width={18} height={18} /><span>WhatsApp us</span></a>}
          </div>
        </div>
      </section>

      {/* Outside catering */}
      <section id="catering" aria-labelledby="catering-title" className="scroll-mt-20 bg-vanilla py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal><p className="eyebrow text-ember">Outside catering</p></Reveal>
            <h2 id="catering-title" className="font-display text-mega mt-4 text-espresso">Great food, <em className="text-brand-green">wherever you celebrate.</em></h2>
            <p className="text-lede mt-6 text-muted">
              Opal&apos;s kitchen can come to you. Tell us about your event and we&apos;ll put together a customised catering arrangement, from tea and snacks for a meeting to a full spread for a family celebration.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {cateringFor.map((c) => (
                <li key={c} className="flex items-center gap-3 text-espresso">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-green text-ivory"><IconCheck width={14} height={14} /></span>{c}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => enquire(WHERE[1])} className="btn btn-dark"><span>Catering enquiry</span><IconArrowRight width={16} height={16} /></button>
              {waCatering() && <a href={waCatering()!} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark"><IconWhatsApp width={18} height={18} /><span>WhatsApp enquiry</span></a>}
            </div>
          </div>
          <Reveal delay={0.1} className="relative mx-auto aspect-square w-full max-w-lg lg:col-span-6">
            <div aria-hidden="true" className="absolute inset-[4%] rounded-full border-[10px] border-caramel" />
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-brand-green" />
            <Image src={cateringImage.src} alt={cateringImage.alt} width={cateringImage.width} height={cateringImage.height} sizes="(min-width:1024px) 40vw, 90vw" className="absolute left-[8%] top-[14%] w-[84%] drop-shadow-[0_30px_40px_rgb(0_0_0/0.4)]" />
          </Reveal>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="enquire" aria-label="Event and catering enquiry form" className="scroll-mt-20 bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <EnquiryForm preset={preset} />
        </div>
      </section>
    </>
  );
}
