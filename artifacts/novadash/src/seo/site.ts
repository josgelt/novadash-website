// Single source of truth for what search engines and link previews see.
// Used twice:
//  - at build time by scripts/prerender.mjs (via src/entry-server.tsx) to write
//    one finished HTML file per route, so robots get text without running JS;
//  - in the browser by useSEO, to keep title/description/canonical in step
//    when the visitor navigates inside the single-page app.
//
// Name protection (Josef, 2026-10-04): the operator's personal name appears only
// on the imprint. Nothing here may contain it: the Organization carries the
// brand and "Salzburg, Österreich" only, and the legal pages stay noindex.
import { translations } from "../i18n/translations";
import { guides, homeFaq, pricingFaq, type GuideId } from "../i18n/guides";
import { plainText } from "../components/b/RichText";

export const SITE_URL = "https://www.novadash.eu";
export const OG_IMAGE = `${SITE_URL}/og-novadash.png`;
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;
// Sample view with made-up orders (the control-room panel of the home page);
// source and command: scripts/screenshot-card.html.
export const SCREENSHOT = `${SITE_URL}/images/novadash-auftragsliste.png`;

export type SeoKey = keyof typeof translations.de.seo;

export interface PageMeta {
  /** Route path without trailing slash ("/" for the home page). */
  path: string;
  /** Key below translations.<lang>.seo */
  seo: SeoKey;
  /** Keep out of the index (legal pages carry the operator's name). */
  noindex?: boolean;
  /** Listed in sitemap.xml (only indexable pages with real content). */
  sitemap?: boolean;
  /** Breadcrumb label for subpages; home has none. */
  crumb?: string;
  /** Pages that describe the product and its price get the SoftwareApplication block. */
  product?: boolean;
  /** Guide, comparison and returns-portal pages (text in src/i18n/guides.ts). */
  guide?: GuideId;
  /** English address of a page (src/i18n/english-paths.ts): pre-rendered in English. */
  lang?: "en";
}

// Every route of src/App.tsx. scripts/prerender.mjs fails the build if a route
// renders the "not found" page, so a renamed route cannot slip through.
export const PAGES: PageMeta[] = [
  { path: "/", seo: "home", sitemap: true, product: true },
  { path: "/funktionen", seo: "features", sitemap: true, crumb: "Funktionen", product: true },
  { path: "/preise", seo: "pricing", sitemap: true, crumb: "Preise", product: true },
  { path: "/ueber-uns", seo: "about", sitemap: true, crumb: "Über uns" },
  { path: "/kontakt", seo: "contact", sitemap: true, crumb: "Kontakt" },
  { path: "/versandetiketten-drucken", seo: "guideLabels", sitemap: true, crumb: "Versandetiketten drucken", guide: "labels" },
  { path: "/sendungsnummern-uebertragen", seo: "guideTracking", sitemap: true, crumb: "Sendungsnummern übertragen", guide: "tracking" },
  { path: "/retourenportal", seo: "returnsPortal", sitemap: true, crumb: "Retourenportal", guide: "returnsPortal", product: true },
  { path: "/billbee-alternative", seo: "billbee", sitemap: true, crumb: "Billbee-Alternative", guide: "billbee" },
  // Second path to the contact form, replaced as main call to action by the
  // direct sign-up (2026-12-06): thin duplicate of /kontakt, keep it out.
  { path: "/early-access", seo: "earlyAccess", noindex: true },
  // Only an embedded third-party status page: nothing to find there.
  { path: "/status", seo: "uptime", noindex: true },
  { path: "/datenschutz", seo: "privacy", noindex: true },
  { path: "/agb", seo: "terms", noindex: true },
  { path: "/avv", seo: "avv", noindex: true },
  { path: "/impressum", seo: "imprint", noindex: true },
  // English addresses of the privacy policy and the data processing agreement
  // (src/i18n/english-paths.ts). They carry no personal name; noindex like
  // their German twins.
  { path: "/en/privacy", seo: "privacy", noindex: true, lang: "en" },
  { path: "/en/dpa", seo: "avv", noindex: true, lang: "en" },
];

/** Written to 404.html; nginx serves it for unknown paths (see docs). */
export const NOT_FOUND_PAGE: PageMeta = { path: "/404", seo: "notFound", noindex: true };

export function normalizePath(path: string): string {
  const p = path.split(/[?#]/)[0].replace(/\/+$/, "");
  return p === "" ? "/" : p;
}

export function findPage(path: string): PageMeta | undefined {
  const p = normalizePath(path);
  return PAGES.find((page) => page.path === p);
}

export function canonicalUrl(page: PageMeta): string {
  return page.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${page.path}`;
}

/** "Preise | NovaDash"; same format as before the pre-rendering. */
export function fullTitle(title: string): string {
  return `${title} | NovaDash`;
}

function seoText(page: PageMeta) {
  return translations[page.lang ?? "de"].seo[page.seo];
}

/** Value for <html lang> of the pre-rendered file (scripts/prerender.mjs). */
export function htmlLang(page: PageMeta): string {
  return page.lang ?? "de";
}

// ---------------------------------------------------------------------------
// Structured data (schema.org JSON-LD): a machine-readable fact sheet.
// Only facts the product and the website already state; no ratings (we have
// none, and invented ones are forbidden under UWG).
// ---------------------------------------------------------------------------

const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "NovaDash",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon-512.png`,
  email: "info@novadash.eu",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salzburg",
    addressCountry: "AT",
  },
  areaServed: ["AT", "DE", "CH"],
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "NovaDash",
  inLanguage: "de",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

// Prices as on the pricing page (Stripe billing plan): 39 €/month or 390 €/year
// net of VAT, 14 days free; the trial is the first, free price component. The gross
// amounts differ by country (20 % AT, 19 % DE), so they are stated in the text only.
function trialThen(price: number, unitCode: "MON" | "ANN", label: string) {
  return {
    "@type": "Offer",
    name: label,
    price: price.toFixed(2),
    priceCurrency: "EUR",
    url: `${SITE_URL}/preise`,
    availability: "https://schema.org/InStock",
    priceSpecification: [
      {
        "@type": "UnitPriceSpecification",
        name: "14 Tage kostenlos testen",
        price: "0.00",
        priceCurrency: "EUR",
        billingDuration: "P14D",
      },
      {
        "@type": "UnitPriceSpecification",
        price: price.toFixed(2),
        priceCurrency: "EUR",
        unitCode,
        valueAddedTaxIncluded: false,
      },
    ],
  };
}

const SOFTWARE_APPLICATION = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "NovaDash",
  url: `${SITE_URL}/`,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Versandsoftware",
  operatingSystem: "Web",
  inLanguage: "de",
  description: translations.de.seo.home.description,
  image: OG_IMAGE,
  screenshot: SCREENSHOT,
  featureList: [
    "Bestellungen aus eBay und WooCommerce in einer Liste",
    "Versandlabels in Serie über SendDrop und Sendcloud, darüber unter anderem DHL und GLS",
    "Direktdruck am Etikettendrucker über den NovaDash Print Client (Windows, macOS)",
    "Automatische Rückmeldung der Sendungsnummern",
    "Retouren und Erstattungen, optionales Retourenportal für den eigenen Shop",
    "Übergabe an den Fulfillment-Dienstleister LogoiX",
  ],
  publisher: { "@id": `${SITE_URL}/#organization` },
  offers: [
    trialThen(39, "MON", "NovaDash monatlich"),
    trialThen(390, "ANN", "NovaDash jährlich"),
  ],
};

// Questions answered on the page, as shown there (answers without link markup).
function faqPage(page: PageMeta, items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${canonicalUrl(page)}#faq`,
    inLanguage: "de",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plainText(item.a) },
    })),
  };
}

// Guides: the section headings that are questions, each with its first paragraph.
function guideQuestions(id: GuideId) {
  return guides[id].sections
    .filter((s) => s.h.trim().endsWith("?"))
    .map((s) => ({ q: s.h, a: s.p[0] }));
}

function article(page: PageMeta, id: GuideId) {
  const g = guides[id];
  return {
    "@type": "Article",
    "@id": `${canonicalUrl(page)}#article`,
    headline: g.title,
    description: seoText(page).description,
    inLanguage: "de",
    datePublished: g.published,
    dateModified: g.modified,
    image: g.image ? `${SITE_URL}${g.image.src}` : OG_IMAGE,
    mainEntityOfPage: canonicalUrl(page),
    // The brand is the author: no personal name anywhere outside the imprint.
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function structuredData(page: PageMeta): object | null {
  if (page.noindex) return null;
  const graph: object[] = [ORGANIZATION, WEBSITE];
  if (page.product) graph.push(SOFTWARE_APPLICATION);
  if (page.path === "/") graph.push(faqPage(page, homeFaq.items));
  if (page.path === "/preise") graph.push(faqPage(page, pricingFaq.items));
  if (page.guide) {
    graph.push(article(page, page.guide));
    const questions = guideQuestions(page.guide);
    if (questions.length > 0) graph.push(faqPage(page, questions));
  }
  if (page.crumb) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.crumb, item: canonicalUrl(page) },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

// ---------------------------------------------------------------------------
// <head> for the pre-rendered HTML
// ---------------------------------------------------------------------------

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// JSON inside <script>: "</" must not appear literally.
function jsonForScript(value: object): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function headTags(page: PageMeta): string {
  const { title, description } = seoText(page);
  const t = fullTitle(title);
  const tags = [
    `<title>${esc(t)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="${page.noindex ? "noindex, follow" : "index, follow"}" />`,
  ];
  // The 404 page answers for many addresses: no canonical, no preview card.
  if (page !== NOT_FOUND_PAGE) {
    const url = canonicalUrl(page);
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="NovaDash" />`,
      `<meta property="og:locale" content="${page.lang === "en" ? "en_GB" : "de_AT"}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:title" content="${esc(t)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:image" content="${OG_IMAGE}" />`,
      `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
      `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
      `<meta property="og:image:alt" content="NovaDash – Versandsoftware für eBay und Online-Shops" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(t)}" />`,
      `<meta name="twitter:description" content="${esc(description)}" />`,
      `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    );
  }
  const data = structuredData(page);
  if (data) tags.push(`<script type="application/ld+json">${jsonForScript(data)}</script>`);
  return tags.join("\n    ");
}

// ---------------------------------------------------------------------------
// robots.txt, sitemap.xml, llms.txt
// ---------------------------------------------------------------------------

export function robotsTxt(): string {
  return [
    "# www.novadash.eu - search engines and AI crawlers are welcome, including",
    "# training crawlers: the website holds nothing confidential.",
    "# Legal pages are NOT blocked here on purpose: they carry noindex, and a",
    "# crawler has to be allowed to fetch a page to see its noindex.",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /print-client/",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}

export function sitemapXml(): string {
  const urls = PAGES.filter((p) => p.sitemap && !p.noindex)
    .map((p) => `  <url>\n    <loc>${canonicalUrl(p)}</loc>\n  </url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// Short plain-text fact sheet for AI tools that read /llms.txt (llmstxt.org).
// Google does not use it; it costs nothing.
export function llmsTxt(): string {
  const s = translations.de.seo;
  const lines = [
    "# NovaDash",
    "",
    `> ${s.home.description}`,
    "",
    "NovaDash ist eine Web-Software (SaaS) für Händler in Österreich, Deutschland und der Schweiz. Sitz: Salzburg, Österreich. Server in der EU. Oberfläche auf Deutsch.",
    "",
    "## Fakten (Stand Januar 2027)",
    "",
    "- Art: Versandsoftware für kleine und mittlere Händler, die mit dem Online-Verkauf anfangen oder wachsen; bewusst einfach gehalten, von der Bestellung bis zum Versandlabel",
    "- Angebunden: eBay, WooCommerce; Amazon ist mit dem eigenen Verkäuferkonto des Betreibers in Betrieb und wird für weitere Händler geöffnet, sobald Amazon die Anbindung freigegeben hat",
    "- Versanddienste: SendDrop und Sendcloud, darüber unter anderem DHL und GLS; Fulfillment: LogoiX",
    "- Druck: NovaDash Print Client für Windows und macOS, direkt am Etikettendrucker",
    "- Preis: 39 € netto pro Monat (inkl. USt. 46,80 € in Österreich, 46,41 € in Deutschland) oder 390 € netto pro Jahr (468,00 € bzw. 464,10 €), fest, ohne Staffeln nach Bestellvolumen und ohne Aufpreis je Marktplatz",
    "- Für wen: alle, die gewerblich verkaufen, auch Kleinunternehmer, Nebengewerbe und Einsteiger; eine UID-Nummer ist nicht nötig; nicht für Verbraucher",
    "- Retourenportal für den eigenen Shop: zusätzlich 7,99 € netto pro Monat (inkl. USt. 9,59 € in Österreich, 9,51 € in Deutschland) oder 79,90 € netto pro Jahr",
    "- Test: 14 Tage kostenlos, danach monatlich kündbar",
    "- Daten: Server in Helsinki, Finnland (EU); Käuferdaten verschlüsselt (AES-256-GCM), Löschung 30 Tage nach der Zustellung; Zwei-Faktor-Anmeldung",
    "- Kein Rechnungsprogramm: Rechnungen gehören nicht zum Standardumfang",
    "",
    "## Häufige Fragen",
    "",
    ...homeFaq.items.flatMap((item) => [`### ${item.q}`, "", plainText(item.a), ""]),
    "## Seiten",
    "",
    ...PAGES.filter((p) => p.sitemap && !p.noindex).map(
      (p) => `- [${s[p.seo].title}](${canonicalUrl(p)}): ${s[p.seo].description}`,
    ),
    "",
    "## Kontakt",
    "",
    "- E-Mail: info@novadash.eu",
    `- Registrierung: https://app.novadash.eu/auth?modus=registrieren`,
    "",
  ];
  return lines.join("\n");
}
