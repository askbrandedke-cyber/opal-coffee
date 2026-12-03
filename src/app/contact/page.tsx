import type { Metadata } from "next";
import { IconArrowUpRight, IconDirections, IconInstagram, IconMail, IconPhone, IconPin, IconWhatsApp } from "@/components/brand/Icons";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { directionsUrl, phoneLocal, siteConfig, socialLinks, telUrl } from "@/content/site";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { waGeneral } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Contact Us: Call or WhatsApp 0712 644 444",
  description: "Contact Opal Coffee along Ngong Road, Nairobi: call or WhatsApp 0712 644 444, send an enquiry, or visit us at Astrol Petrol Station. Open daily 6 AM – 10 PM.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const tel = telUrl();
  const wa = waGeneral();
  return (
    <>
      <PageHero eyebrow="Contact" lines={["Say hello", <em key="h" className="opal-text">to Opal.</em>]} intro={<>Questions, feedback or an event idea? WhatsApp or call <span className="text-ivory">{phoneLocal}</span>, or send a message and the team will get back to you.</>} />
      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-col gap-3 rounded-[1.5rem] bg-brand-green p-6 text-white sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display text-2xl leading-tight">Planning a celebration, catering, a cake or a meeting?</p>
              <a href="/services#enquire" className="btn btn-primary shrink-0 !min-h-11"><span>Use the enquiry form</span></a>
            </div>
            <ContactForm />
          </div>
          <aside className="space-y-6 lg:col-span-4 lg:col-start-9" aria-label="Other ways to reach Opal">
            <div className="rounded-[2rem] bg-espresso p-8 text-ivory">
              <h2 className="eyebrow text-caramel-soft">Direct</h2>
              <ul className="mt-5 space-y-4">
                {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full"><IconWhatsApp width={18} height={18} /><span>WhatsApp {phoneLocal}</span></a></li>}
                {tel && <li><a href={tel} className="nav-link inline-flex items-center gap-3"><IconPhone className="text-caramel-soft" />Call {phoneLocal}</a></li>}
                {siteConfig.email && <li><a href={`mailto:${siteConfig.email}`} className="nav-link inline-flex items-center gap-3"><IconMail className="text-caramel-soft" />{siteConfig.email}</a></li>}
                {socialLinks.map((s) => <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="nav-link inline-flex items-center gap-3"><IconInstagram className="text-caramel-soft" />{s.label}</a></li>)}
                {!wa && !tel && !siteConfig.email && socialLinks.length === 0 && (
                  <li className="text-ivory/65">Phone, WhatsApp and social links will appear here once confirmed. Until then, the form or a visit is the best way to reach us.</li>
                )}
              </ul>
            </div>
            <div className="rounded-[2rem] bg-ivory p-8">
              <h2 className="eyebrow flex items-center gap-2 text-ember"><IconPin width={16} height={16} />Visit</h2>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-muted">{siteConfig.legalName}</p>
              <p className="mt-1 font-display text-2xl leading-snug text-espresso">{siteConfig.location.displayAddress}</p>
              {siteConfig.location.nearbyLandmark && <p className="mt-1 text-muted">Near {siteConfig.location.nearbyLandmark}</p>}
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-6 w-full"><IconDirections width={18} height={18} /><span>Get Directions</span><IconArrowUpRight width={14} height={14} /></a>
            </div>
            <div className="rounded-[2rem] bg-ivory p-8">
              <h2 className="eyebrow mb-4 text-ember">Opening hours</h2>
              <OpeningHours compact />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
