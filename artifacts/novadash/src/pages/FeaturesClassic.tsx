import { useI18n } from "@/i18n";
import { SIGNUP_URL } from "@/lib/signup";
import { useSEO } from "@/hooks/use-seo";
import { pagesB } from "@/i18n/pages-b";
import { RichText } from "@/components/b/RichText";
import { localizedPath } from "@/i18n/english-paths";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";

// Classic design: same feature texts as the other designs (pages-b.ts), in the
// classic look. One source keeps the feature description identical everywhere.
export default function FeaturesClassic() {
  const { t, lang } = useI18n();
  useSEO('seo.features.title', 'seo.features.description');

  const c = pagesB[lang].features;
  const a = c.amazon;

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 nd-botanical-dots opacity-50 pointer-events-none z-0"></div>
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[var(--color-primary)] opacity-[0.06] blur-[100px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto max-w-4xl text-center relative z-10 nd-botanical-fade-up">
          <div className="text-xs font-mono font-semibold tracking-widest uppercase text-[var(--color-primary)] mb-4">
            {t('nav.features')}
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-semibold text-[var(--color-text)] mb-6 leading-[1.1] tracking-tight">
            {c.title}
          </h1>
          <p className="text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto leading-relaxed">
            {c.subtitle}
          </p>
        </div>
      </section>

      {/* Feature cards */}
      <section className="py-24 px-6 md:px-12 bg-white border-t border-[var(--color-border)] relative z-10">
        <div className="container mx-auto max-w-6xl grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {c.sections.map((s) => (
            <div key={s.n} className="nd-botanical-card p-8">
              <div className="text-xs font-mono font-semibold tracking-widest text-[var(--color-primary)] mb-4">{s.n}</div>
              <h2 className="text-2xl font-serif font-semibold text-[var(--color-text)] mb-3 leading-tight">{s.t}</h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-6"><RichText text={s.d} /></p>
              <ul className="flex flex-wrap gap-2" aria-label={s.t}>
                {s.tags.map((tag) => (
                  <li key={tag} className="font-mono text-xs px-2 py-1 rounded border border-[var(--color-border)] text-[var(--color-text-muted)]">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Seller-account functions; Amazon named only in running text */}
      <section id="verkaeuferkonto" className="py-24 px-6 md:px-12 bg-[var(--color-bg-alt)] border-t border-[var(--color-border)] relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono font-semibold tracking-widest uppercase text-[var(--color-accent)] mb-4">{a.eyebrow.replace(/^\/\/\s*/, '')}</div>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--color-text)] mb-5 leading-tight">{a.title}</h2>
            <div className="w-12 h-1 rounded bg-[var(--color-text)] mb-6"></div>
            <p className="text-lg text-[var(--color-text-muted)] leading-relaxed">{a.intro}</p>
          </div>
          {/* Two groups: what runs today (check mark), and what is applied for
              but not built yet (hollow dot, so it does not read as available) */}
          {[
            { title: a.liveTitle, note: a.liveNote, cards: a.items, live: true },
            { title: a.plannedTitle, note: a.plannedNote, cards: a.planned, live: false },
          ].map((group, i) => (
            <div key={group.title} className={i > 0 ? "mt-16" : undefined}>
              <h3 className="text-2xl font-serif font-semibold text-[var(--color-text)] mb-2">{group.title}</h3>
              <p className="max-w-3xl text-[var(--color-text-muted)] leading-relaxed mb-6">{group.note}</p>
              <div className="grid md:grid-cols-2 gap-6">
                {group.cards.map((item) => (
                  <div key={item.t} className="flex gap-4 p-6 rounded-lg bg-white border border-[var(--color-border)]">
                    {group.live ? (
                      <div className="w-5 h-5 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0 mt-1">
                        <CheckCircle2 className="text-[var(--color-primary)]" size={14} />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-[var(--color-border)] shrink-0 mt-1" aria-hidden="true"></div>
                    )}
                    <div>
                      <h4 className="text-xl font-serif font-semibold text-[var(--color-text)] mb-2">{item.t}</h4>
                      <p className="text-[var(--color-text-muted)] leading-relaxed text-sm">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p className="mt-10 max-w-3xl text-[var(--color-text-muted)] leading-relaxed">
            {a.data}{" "}
            <Link href={localizedPath("/datenschutz", lang)} className="text-[var(--color-primary)] underline underline-offset-2">{a.dataLink}</Link>
          </p>
          <p className="mt-4 max-w-3xl text-sm text-[var(--color-text-muted)] leading-relaxed">{a.trademark}</p>
        </div>
      </section>

      {/* Security */}
      <section className="py-24 px-6 md:px-12 bg-white border-t border-[var(--color-border)] relative z-10">
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-12 gap-12">
          <h2 className="lg:col-span-5 text-3xl md:text-4xl font-serif font-semibold text-[var(--color-text)] leading-tight">{c.security.title}</h2>
          <ul className="lg:col-span-7 space-y-3">
            {c.security.items.map((item) => (
              <li key={item} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)]">
                <div className="w-5 h-5 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="text-[var(--color-primary)]" size={14} />
                </div>
                <span className="text-[var(--color-text)] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-12 bg-[var(--color-secondary)] text-white relative z-10 overflow-hidden">
        <div className="absolute inset-0 nd-botanical-grid opacity-10 pointer-events-none z-0"></div>
        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6 leading-tight text-white">
            {t('home.cta.title1')}{" "}
            <span className="italic text-[var(--color-primary)]">{t('home.cta.title2')}</span>
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            {t('home.cta.subtitle')}
          </p>
          <Button asChild className="nd-botanical-btn-primary px-8 py-6 text-sm font-mono uppercase tracking-wide flex items-center gap-3 mx-auto">
            <a href={SIGNUP_URL}>
              {t('home.cta.button')}
              <ArrowRight size={16} />
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
