import { Link } from "wouter";
import { SIGNUP_URL } from "@/lib/signup";
import { useI18n } from "@/i18n";
import { useSEO } from "@/hooks/use-seo";
import { homeSignal } from "@/i18n/home-signal";

// Sample rows for the hero card (illustrative, not real orders).
const SAMPLE = [
  { id: "#12-4417", item: "Kaffeemühle Edelstahl", channel: "eBay" },
  { id: "#11-0293", item: "Thermobecher 2er Set", channel: "eBay" },
  { id: "#WC-1084", item: "Filterhalter Keramik", channel: "WooCommerce" },
];
const BARS = [8, 14, 10, 20, 12, 24, 16, 9, 18, 26, 12, 15, 22, 10, 17, 25, 11, 19, 14, 23, 9, 16, 21, 12];

export default function HomeSignal() {
  const { lang } = useI18n();
  useSEO("seo.home.title", "seo.home.description");
  const c = homeSignal[lang];

  return (
    <>
      {/* Hero */}
      <section className="bg-[var(--sig-black)] text-[#F4F1EA]">
        <div className="mx-auto max-w-[1200px] px-6 pt-32 md:pt-36 pb-[72px]">
          <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 px-3.5 py-[7px] text-[13px] text-[#CFCABE]">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--sig-yellow)] shadow-[0_0_0_4px_rgba(247,216,74,0.18)]" aria-hidden="true"></span>
            {c.pill}
          </p>
          <h1 className="nd-signal-display mb-12 max-w-[1000px] text-[44px] md:text-[76px] leading-[1.02] tracking-[-0.045em] font-extrabold">
            {c.titleA}<span className="text-[var(--sig-yellow)]">{c.titleMark}</span>{c.titleB}
          </h1>
          <div className="flex flex-wrap gap-12 items-start">
            <div className="flex-[1_1_420px] min-w-0">
              <p className="mb-8 max-w-[520px] text-lg leading-[1.7] text-[#CFCABE]">{c.intro}</p>
              <Link href="/funktionen" className="inline-flex items-center gap-3.5 font-semibold text-[15px] text-[#F4F1EA]">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#F4F1EA"><path d="M7 4v16l13-8z" /></svg>
                </span>
                {c.tour} <span className="text-[var(--sig-yellow)]" aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="flex-[1_1_440px] min-w-0">
              <div className="overflow-hidden rounded-[14px] bg-[#FBFAF6] text-[var(--sig-ink)]">
                <div className="flex items-center justify-between border-b border-[#E6E2D8] px-[18px] py-3.5 text-sm font-semibold">
                  <span>{c.cardTitle}</span>
                  <span className="tracking-[2px] text-[#8A8578]" aria-hidden="true">•••</span>
                </div>
                <div className="px-[18px] pt-5 pb-[18px]">
                  <div className="nd-signal-display mb-3.5 text-xl font-extrabold tracking-[-0.02em]">{c.cardHead}</div>
                  {SAMPLE.map((o) => (
                    <div key={o.id} className="mb-2 flex justify-between gap-3 rounded-[10px] border border-[#E6E2D8] bg-white px-3.5 py-[11px] text-sm">
                      <span><strong className="font-semibold">{o.id}</strong> <span className="text-[#6B675C]">· {o.item}</span></span>
                      <span className="text-[#6B675C]">{o.channel}</span>
                    </div>
                  ))}
                  <a href={SIGNUP_URL} className="mt-1.5 flex h-[50px] w-full items-center justify-center rounded-[10px] bg-[#3B382F] font-bold text-[15px] text-[#FBFAF6]">
                    {c.cardButton} ↗
                  </a>
                  <p className="mt-3 text-xs text-[#6B675C]">{c.cardNote}</p>
                </div>
              </div>
              {/* Below sm the connector lines drop out and the steps may wrap: at full width the
                  row needs ~414 px and widened the whole page on phones, pushing the header's
                  menu button off screen. */}
              <ol className="mt-5 flex flex-wrap sm:flex-nowrap items-center gap-2 text-[13px] text-[#CFCABE]" aria-label={lang === "de" ? "Ablauf" : "Process"}>
                {c.steps.map((s, i) => (
                  <li key={s} className={`flex items-center gap-2 ${i < c.steps.length - 1 ? "flex-1" : ""}`}>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${i === 0 ? "bg-[var(--sig-yellow)] text-[var(--sig-ink)]" : "border border-[#6B675C] text-[#CFCABE]"}`}
                      aria-hidden="true"
                    >
                      {i === 0 ? "●" : "✓"}
                    </span>
                    <span>{s}</span>
                    {i < c.steps.length - 1 && <span className="hidden sm:block h-px min-w-6 flex-1 bg-white/15" aria-hidden="true"></span>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Yellow band */}
      <section className="bg-[var(--sig-yellow)] text-[var(--sig-ink)]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-[22px]">
          <span className="nd-signal-display text-lg font-bold">{c.band}</span>
          <Link href="/funktionen" aria-label={c.tour} className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-[var(--sig-ink)] text-xl">→</Link>
        </div>
      </section>

      {/* Comparison */}
      <section className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 py-24">
        <div className="flex-[1_1_420px]">
          <p className="mb-[18px] text-[13px] font-semibold">{c.testEyebrow}</p>
          <h2 className="nd-signal-display mb-5 text-[36px] md:text-[52px] leading-[1.05] tracking-[-0.04em] font-extrabold">{c.testTitle}</h2>
          <p className="max-w-[460px] text-[17px] leading-[1.7] text-[#6B675C]">{c.testText}</p>
        </div>
        <div className="flex flex-[1_1_460px] flex-col gap-3.5">
          <div className="rounded-[14px] border border-[#E6E2D8] bg-white px-[22px] py-5 text-[#6B675C]">
            <div className="mb-2.5 text-[13px] font-semibold text-[var(--sig-ink)]">{c.without}</div>
            <p className="text-base leading-relaxed">{c.withoutQuote}</p>
          </div>
          <div className="rounded-[14px] bg-[var(--sig-yellow)] p-[22px] text-[var(--sig-ink)]">
            <div className="mb-2.5 flex justify-between text-[13px] font-bold"><span>{c.with}</span><span aria-hidden="true">✓</span></div>
            <p className="nd-signal-display mb-[18px] text-[22px] leading-snug font-bold tracking-[-0.02em]">{c.withQuote}</p>
            <div className="flex h-[26px] items-end gap-1" aria-hidden="true">
              {BARS.map((h, i) => <span key={i} className="w-1 rounded-sm bg-[var(--sig-ink)]" style={{ height: h }}></span>)}
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-[1200px] px-6 pt-6 pb-24">
        <p className="mb-[18px] text-[13px] font-semibold">{c.stepsEyebrow}</p>
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-[#E0DCD1] pb-10">
          <h2 className="nd-signal-display text-[36px] md:text-[52px] leading-[1.05] tracking-[-0.04em] font-extrabold">{c.stepsTitle1}<br />{c.stepsTitle2}</h2>
          <p className="max-w-[380px] text-[17px] leading-relaxed text-[#6B675C]">{c.stepsText}</p>
        </div>
        {c.rows.map((r, i) => (
          <div key={r.t} className="grid grid-cols-1 items-center gap-6 border-b border-[#E0DCD1] py-9 md:grid-cols-[80px_minmax(0,1fr)_320px]">
            <span className="text-sm text-[#6B675C]">0{i + 1}</span>
            <div>
              <h3 className="nd-signal-display mb-2.5 text-[26px] font-bold tracking-[-0.02em]">{r.t}</h3>
              <p className="max-w-[520px] text-base leading-relaxed text-[#6B675C]">{r.d}</p>
            </div>
            <div className="rounded-[14px] border border-[#E0DCD1] bg-white px-[18px] py-4" aria-hidden="true">
              <div className="mb-[18px] flex justify-between text-[13px] font-semibold"><span>{r.card}</span><span>✓</span></div>
              <div className="flex h-11 items-end gap-2.5">
                <span className="h-3.5 w-10 rounded-[3px] bg-[#E6E2D8]"></span>
                <span className="h-[22px] w-10 rounded-[3px] bg-[#E6E2D8]"></span>
                <span className="h-10 w-10 rounded-[3px] bg-[var(--sig-yellow)]"></span>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Price strip + closing bar */}
      <section className="mx-auto max-w-[1200px] px-6 pb-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6 rounded-[18px] border border-[#E0DCD1] bg-white px-10 py-9">
          <div>
            <div className="mb-2 text-[13px] font-semibold text-[#6B675C]">{c.priceEyebrow}</div>
            <div className="nd-signal-display text-5xl font-extrabold tracking-[-0.04em]">
              {c.price} <span className="text-lg font-semibold tracking-normal text-[#6B675C]">{c.priceUnit}</span>
            </div>
          </div>
          <Link href="/preise" className="rounded-[10px] bg-[var(--sig-black)] px-6 py-4 font-bold text-[15px] text-[#FBFAF6]">{c.priceCta} →</Link>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[#E0DCD1] bg-[#FBFAF6] px-[22px] py-[18px] shadow-[0_10px_30px_-18px_rgba(24,22,15,0.35)]">
          <div><strong className="text-[15px]">{c.barTitle}</strong><div className="text-[13px] text-[#6B675C]">{c.barText}</div></div>
          <a href={SIGNUP_URL} className="rounded-[10px] bg-[var(--sig-black)] px-5 py-[13px] font-bold text-sm text-[#FBFAF6]">{c.barCta} →</a>
        </div>
      </section>
    </>
  );
}
