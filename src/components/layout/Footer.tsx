import Link from "next/link";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { Logo } from "@/components/layout/Header";
import { IconArrowUpRight, IconDirections, IconMail, IconPhone, IconPin, IconWhatsApp } from "@/components/brand/Icons";
import { directionsUrl, navigation, phoneLocal, siteConfig, socialLinks, telUrl } from "@/content/site";
import { waGeneral } from "@/lib/wa";

export function Footer() {
  const tel = telUrl();
  const wa = waGeneral();
  const year = 2026;
  return (
    <footer className="grain relative overflow-hidden bg-obsidian text-ivory">
      <div className="opal-line h-px w-full opacity-50" />
      <div className="mx-auto max-w-[1440px] px-5 pb-6 pt-20 sm:px-8 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-2xl bg-cream px-5 py-3"><Logo className="h-16 w-auto" /></span>
            <p className="mt-8 max-w-sm font-display text-3xl leading-tight text-ivory/90">
              Great Taste. Great Moments. Great Offers! <span className="italic text-caramel-soft">{siteConfig.tagline}</span>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              {siteConfig.delivery.glovo && <a href={siteConfig.delivery.glovo} target="_blank" rel="noopener noreferrer" data-context="footer" className="btn !min-h-11 bg-[#ffc244] !text-[0.7rem] text-[#00281f]"><span>Order on Glovo</span></a>}
              {siteConfig.delivery.boltFood && <a href={siteConfig.delivery.boltFood} target="_blank" rel="noopener noreferrer" data-context="footer" className="btn !min-h-11 bg-[#34d186] !text-[0.7rem] text-[#0b2a1b]"><span>Order on Bolt Food</span></a>}
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" data-context="footer" className="btn btn-ghost-light !min-h-11 !text-[0.7rem]">
                <IconDirections width={16} height={16} />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="eyebrow text-ivory/45">Explore</h2>
            <ul className="mt-6 space-y-3 text-ivory/80">
              {[...navigation, { href: "/order", label: "Order Online" }, { href: "/visit", label: "Visit & Directions" }].map((n) => (
                <li key={n.href}><Link className="nav-link" href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-ivory/45">Find us</h2>
            <address className="mt-6 space-y-4 not-italic text-ivory/80">
              <p className="flex gap-3"><IconPin className="mt-0.5 shrink-0 text-caramel" />
                <span><span className="text-ivory">{siteConfig.legalName}</span><br />{siteConfig.location.streetAddress}<br />{siteConfig.location.locality}, {siteConfig.location.country}
                  {siteConfig.location.nearbyLandmark && <><br /><span className="text-ivory/55">Near {siteConfig.location.nearbyLandmark}</span></>}
                </span>
              </p>
              {tel && <p className="flex gap-3"><IconPhone className="shrink-0 text-caramel" /><a href={tel} className="nav-link">{phoneLocal}</a></p>}
              {wa && <p className="flex gap-3"><IconWhatsApp className="shrink-0 text-caramel" /><a href={wa} target="_blank" rel="noopener noreferrer" className="nav-link">WhatsApp {phoneLocal}</a></p>}
              {siteConfig.email && <p className="flex gap-3"><IconMail className="shrink-0 text-caramel" /><a href={`mailto:${siteConfig.email}`} className="nav-link">{siteConfig.email}</a></p>}
            </address>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-ivory/45">Hours</h2>
            <div className="mt-6 text-ivory/80">
              <OpeningHours tone="dark" compact />
            </div>
            {socialLinks.length > 0 && (
              <>
                <h2 className="eyebrow mt-10 text-ivory/45">Follow</h2>
                <ul className="mt-5 space-y-2">
                  {socialLinks.map((s) => (
                    <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="nav-link inline-flex items-center gap-1.5">{s.label}<IconArrowUpRight width={14} height={14} /></a></li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <p aria-hidden="true" className="pointer-events-none mt-20 select-none text-center font-display font-semibold leading-[0.8] tracking-[0.06em] text-transparent [-webkit-text-stroke:1px_rgb(217_180_138/0.35)] [font-size:clamp(5rem,27vw,26rem)]">
          OPAL
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.legalName} · {siteConfig.location.displayAddress} · All photography © Opal Coffee.</p>
          <p>Enquiry details are used only to reply to you. Analytics run only with your consent.</p>
        </div>
      </div>
    </footer>
  );
}
