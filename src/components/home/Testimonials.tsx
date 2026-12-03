import { IconArrowUpRight, IconStar, IconWhatsApp } from "@/components/brand/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { reviews } from "@/content/reviews";
import { showPlaceholders, siteConfig, whatsappUrl } from "@/content/site";

/**
 * "What our customers say". Shows ONLY verified reviews from content/reviews.ts
 * (added by Opal management). With none yet, it invites guests to share their
 * experience instead. Never invents names, quotes or ratings.
 */
export function Testimonials() {
  const preview = reviews.length === 0 && showPlaceholders;
  const items = preview
    ? [1, 2, 3].map((i) => ({ quote: "Placeholder: a verified guest review will appear here once Opal approves it for publication.", author: `Guest name ${i}`, source: "Source" as string, sourceUrl: undefined as string | undefined }))
    : reviews;
  const google = siteConfig.googleReviewsUrl;
  const wa = whatsappUrl("Hello Opal Coffee, I'd like to share feedback about my visit:");

  return (
    <section aria-labelledby="reviews-title" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {preview && <p className="eyebrow mb-6 inline-block rounded-full border border-dashed border-ember px-4 py-2 text-ember">Design preview · hidden in production</p>}
        <Reveal><p className="eyebrow text-ember">Reviews</p></Reveal>
        <h2 id="reviews-title" className="font-display text-mega mt-5 text-espresso">What our customers <em className="text-brand-green">say.</em></h2>

        {items.length > 0 ? (
          <ul className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {items.map((r, i) => (
              <li key={i} className="w-[85vw] max-w-md shrink-0 snap-start rounded-[1.75rem] bg-ivory p-8 shadow-[0_30px_60px_-35px_rgb(48_32_22/0.4)]">
                <blockquote>
                  <p className="font-display text-2xl leading-snug text-espresso">“{r.quote}”</p>
                  <footer className="mt-6 text-sm text-muted">
                    {r.author}, <cite className="not-italic">{r.sourceUrl ? <a className="nav-link" href={r.sourceUrl} target="_blank" rel="noopener noreferrer">{r.source}</a> : r.source}</cite>
                  </footer>
                </blockquote>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal className="mt-12 grid items-center gap-8 rounded-[2rem] bg-ivory p-8 shadow-[0_30px_60px_-40px_rgb(48_32_22/0.4)] sm:p-12 lg:grid-cols-[1fr_auto]">
            <div>
              <p aria-hidden="true" className="flex gap-1 text-caramel">{[0, 1, 2, 3, 4].map((i) => <IconStar key={i} width={22} height={22} />)}</p>
              <p className="font-display mt-4 text-3xl leading-tight text-espresso sm:text-4xl">Been to Opal? We&apos;d love to hear about it.</p>
              <p className="mt-3 max-w-xl text-muted">Guest reviews will appear here once they&apos;re verified. Tell us about your visit, your favourite dish or your celebration.</p>
            </div>
            <div className="flex flex-col gap-3">
              {google && (
                <a href={google} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><span>Leave a Google review</span><IconArrowUpRight width={14} height={14} /></a>
              )}
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className={`btn ${google ? "btn-ghost-dark" : "btn-dark"}`}><IconWhatsApp width={18} height={18} /><span>Share your feedback</span></a>
              )}
            </div>
          </Reveal>
        )}
        {items.length > 0 && google && (
          <a href={google} target="_blank" rel="noopener noreferrer" className="nav-link mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-espresso">
            Leave a Google review <IconArrowUpRight width={16} height={16} />
          </a>
        )}
      </div>
    </section>
  );
}
