import { Link } from "wouter";
import { useSEO } from "@/hooks/use-seo";
import { guides, type GuideId } from "@/i18n/guides";
import { PageHero, CtaRow } from "@/components/b/PageHero";
import { RichText } from "@/components/b/RichText";
import { DataTable } from "@/components/b/Faq";

// Guides, the comparison page and the returns-portal page: one layout, the
// text lives in src/i18n/guides.ts. Every section heading is a question a
// merchant types into a search box; the first paragraph answers it directly.
// German only: the English switch has no address of its own, so there is
// nothing for an English version to be found under.
function GuidePage({ id }: { id: GuideId }) {
  const c = guides[id];
  useSEO(`seo.${c.seo}.title`, `seo.${c.seo}.description`);

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} subtitle={c.lead} />

      <article className="mx-auto max-w-[1200px] px-6 pb-16">
        <p className="nd-mono text-xs tracking-[0.04em] text-[var(--color-faint)]">{c.updated}</p>

        {c.image && (
          <figure className="mt-8 max-w-[960px]">
            <img
              src={c.image.src}
              alt={c.image.alt}
              width={c.image.width}
              height={c.image.height}
              loading="lazy"
              className="w-full h-auto rounded-xl border border-[var(--color-border)]"
            />
            <figcaption className="mt-2.5 text-[13px] text-[var(--color-faint)]">{c.image.caption}</figcaption>
          </figure>
        )}

        {c.sections.map((s) => (
          <section key={s.h} className="mt-12 max-w-[820px]">
            <h2 className="mb-4 text-[26px] md:text-[30px] leading-tight tracking-[-0.02em] font-bold">{s.h}</h2>
            {s.p.map((p, i) => (
              <p
                key={p}
                className={i === 0
                  ? "text-[17px] leading-relaxed text-[var(--color-text)]"
                  : "mt-3.5 text-[16px] leading-relaxed text-[var(--color-text-muted)]"}
              >
                <RichText text={p} />
              </p>
            ))}
            {s.steps && (
              <ol className="mt-5 grid gap-2.5">
                {s.steps.map((step, i) => (
                  <li key={step} className="flex gap-3.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 text-[15px] leading-relaxed">
                    <span className="nd-mono shrink-0 text-xs leading-[1.9] text-[var(--color-primary)]" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span><RichText text={step} /></span>
                  </li>
                ))}
              </ol>
            )}
            {s.list && (
              <ul className="mt-5 grid gap-2.5">
                {s.list.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                    <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[var(--st-sent)]" aria-hidden="true"></span>
                    <span><RichText text={item} /></span>
                  </li>
                ))}
              </ul>
            )}
            {s.table && <DataTable head={s.table.head} rows={s.table.rows} />}
            {s.after?.map((p) => (
              <p key={p} className="mt-4 text-[15px] leading-relaxed text-[var(--color-text-muted)]"><RichText text={p} /></p>
            ))}
          </section>
        ))}

        {c.sources && (
          <section className="mt-14 max-w-[820px] border-t border-[var(--color-border)] pt-7">
            <h2 className="nd-mono mb-3 text-xs tracking-[0.06em] uppercase text-[var(--color-faint)]">{c.sources.title}</h2>
            <ul className="grid gap-1.5 text-[13px] leading-relaxed text-[var(--color-faint)]">
              {c.sources.items.map((src) => (
                <li key={src.url}>
                  {src.label}:{" "}
                  <a href={src.url} rel="nofollow noopener" className="underline underline-offset-2 break-all hover:text-[var(--color-text)]">{src.url}</a>
                </li>
              ))}
            </ul>
            {c.sources.note && <p className="mt-4 text-[13px] leading-relaxed text-[var(--color-faint)]">{c.sources.note}</p>}
          </section>
        )}
      </article>

      <section className="border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-[1200px] px-6 py-12">
          <h2 className="nd-mono mb-5 text-xs tracking-[0.06em] uppercase text-[var(--color-faint)]">{c.relatedTitle}</h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            {c.related.map((r) => (
              <li key={r.href} className="bg-[var(--color-bg)]">
                <Link href={r.href} className="block px-6 py-5 hover:bg-[var(--color-surface)] transition-colors">
                  <span className="block text-[17px] font-semibold tracking-[-0.01em]">{r.label}</span>
                  <span className="mt-1 block text-sm text-[var(--color-text-muted)]">{r.hint}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaRow title={c.cta.title} text={c.cta.text} button={c.cta.button} />
    </>
  );
}

export const LabelsGuide = () => <GuidePage id="labels" />;
export const TrackingGuide = () => <GuidePage id="tracking" />;
export const BillbeeAlternative = () => <GuidePage id="billbee" />;
export const ReturnsPortal = () => <GuidePage id="returnsPortal" />;
