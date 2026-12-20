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
          <div className="mt-3 flex flex-wrap items-baseline gap-3">
            <span className="nd-mono text-[56px] font-semibold leading-none">{c.plan.monthly}</span>
            <span className="text-[var(--color-text-muted)]">{c.plan.monthlyUnit}</span>
          </div>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">{c.plan.yearly}</p>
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

        <div className="flex-[1_1_300px] flex flex-col gap-5">
          {c.addons.map((addon) => (
            <div key={addon.name} className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
              <div className="nd-mono text-xs tracking-[0.06em] text-[var(--color-faint)]">{addon.name}</div>
              <div className="nd-mono mt-3 text-[28px] font-semibold" style={{ color: "var(--st-label)" }}>{addon.price}</div>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">{addon.yearly}</p>
              <p className="mt-5 text-[15px] leading-relaxed text-[var(--color-text-muted)]"><RichText text={addon.d} /></p>
            </div>
          ))}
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
