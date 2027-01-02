import { Link } from "wouter";
import { SIGNUP_URL } from "@/lib/signup";
import { useI18n } from "@/i18n";
import { useSEO } from "@/hooks/use-seo";
import { useDesign } from "@/theme";
import { pagesB } from "@/i18n/pages-b";
import { PageHero } from "@/components/b/PageHero";
import { RichText } from "@/components/b/RichText";
import { FaqList } from "@/components/b/Faq";
import { pricingFaq } from "@/i18n/guides";
import PricingClassic from "./PricingClassic";

export default function Pricing() {
  const design = useDesign();
  return design === "classic" ? <PricingClassic /> : <PricingB />;
}

function PricingB() {
  const { lang } = useI18n();
  useSEO("seo.pricing.title", "seo.pricing.description");
  const c = pagesB[lang].pricing;

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />

      <section className="mx-auto max-w-[1200px] px-6 pb-20 flex flex-wrap gap-5 items-start">
        <div className="flex-[2_1_520px] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
          <div className="nd-mono text-xs tracking-[0.06em] text-[var(--color-faint)]">{c.plan.name}</div>
          <ul className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-3">
            {c.plan.monthly.map((p) => (
              <li key={p.price}>
                <span className="nd-mono block text-[38px] font-semibold leading-none tracking-[-0.04em]">{p.price}</span>
                <span className="mt-2 block text-sm text-[var(--color-text-muted)]">{p.note}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-[var(--color-text-muted)]">{c.plan.yearly}</p>
          <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {c.plan.includes.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px]">
                <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[var(--st-sent)]" aria-hidden="true"></span>
                <span><RichText text={item} /></span>
              </li>
            ))}
          </ul>
          <a href={SIGNUP_URL} className="nd-btn-lime mt-8 px-6 py-4 text-base">{c.plan.cta}</a>
        </div>

        <div className="flex-[1_1_300px] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
          <div className="nd-mono text-xs tracking-[0.06em] text-[var(--color-faint)]">{c.addon.name}</div>
          <ul className="mt-4 grid gap-y-2">
            {c.addon.monthly.map((p) => (
              <li key={p.price} className="flex flex-wrap items-baseline gap-x-2">
                <span className="nd-mono text-2xl font-semibold leading-none tracking-[-0.04em]" style={{ color: "var(--st-label)" }}>{p.price}</span>
                <span className="text-sm text-[var(--color-text-muted)]">{p.note}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-[var(--color-text-muted)]">{c.addon.yearly}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-[var(--color-text-muted)]"><RichText text={c.addon.d} /></p>
        </div>
      </section>

      <section className="border-t border-[var(--color-border)]">
        <ul className="mx-auto max-w-[1200px] px-6 py-10 flex flex-wrap gap-x-10 gap-y-3 text-sm text-[var(--color-text-muted)]">
          {c.notes.map((n) => (
            <li key={n} className="nd-mono">{n}</li>
          ))}
        </ul>
      </section>

      {/* Price questions merchants ask before choosing; German only (see Guide.tsx) */}
      {lang === "de" && (
        <section className="border-t border-[var(--color-border)]">
          <div className="mx-auto max-w-[1200px] px-6 py-20">
            <p className="nd-mono mb-4 text-[13px] tracking-[0.04em] text-[var(--color-primary)]">{pricingFaq.eyebrow}</p>
            <h2 className="mb-8 max-w-[860px] text-[28px] md:text-[34px] leading-tight tracking-[-0.025em] font-bold">{pricingFaq.title}</h2>
            <FaqList items={pricingFaq.items} />
            <p className="mt-5 max-w-[820px] text-[13px] leading-relaxed text-[var(--color-faint)]"><RichText text={pricingFaq.note} /></p>
          </div>
        </section>
      )}
    </>
  );
}
