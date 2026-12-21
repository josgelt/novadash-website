// Copy for the subpages (design B and Signal; the classic design reuses the
// feature texts). Facts only: integrations, prices and data handling as they
// exist in the product (prices: Stripe billing plan, 2026-11; Amazon functions:
// the SP-API operations NovaDash calls, server/lib/integration-manifest.ts in
// josgelt/nova, checked 2026-12-02). Amazon is named only descriptively in
// running text (Solution Provider Portal Agreement §12.2): never in headings,
// eyebrows, tags or buttons, no logo, no partner/official wording.
// Cross-links are written as "[label](/path)" inside the German texts and
// rendered by components/b/RichText.

export const pagesB = {
  de: {
    features: {
      eyebrow: "// FUNKTIONEN",
      title: "Alles, was zwischen Bestellung und Paket passiert.",
      subtitle: "Ein Arbeitsplatz für Aufträge, Labels, Druck, Tracking und Retouren – für Händler, die auf mehreren Marktplätzen verkaufen.",
      sections: [
        { n: "[01]", t: "Aufträge aus allen Kanälen", d: "Neue Bestellungen von eBay, WooCommerce und Ecwid laufen automatisch ein – sortiert, durchsuchbar, ohne Doppelte. Stornierungswünsche von Käufern sind direkt am Auftrag sichtbar. Die Anbindung an Amazon folgt, sobald Amazon sie freigegeben hat.", tags: ["Marktplätze", "Online-Shops"] },
        { n: "[02]", t: "Versandlabels in Serie", d: "Aufträge markieren, Versanddienst wählen, alle Labels auf einmal erzeugen – auch Retourenlabels. Wie das Schritt für Schritt geht, steht im Ratgeber [Versandetiketten in Serie drucken](/versandetiketten-drucken).", tags: ["DHL", "GLS", "Sendcloud", "SendDrop"] },
        { n: "[03]", t: "Drucken ohne Umweg", d: "Der NovaDash Print Client schickt Labels direkt an Ihren Etikettendrucker. Kein Herunterladen, kein Öffnen, kein Druckdialog.", tags: ["Windows", "macOS"] },
        { n: "[04]", t: "Tracking und Rückmeldung", d: "Sendungsnummern gehen [automatisch an den Marktplatz zurück](/sendungsnummern-uebertragen). Hängende Sendungen ohne neuen Status fallen auf, bevor der Kunde fragt.", tags: ["Automatische Rückmeldung", "Sendungsverfolgung"] },
        { n: "[05]", t: "Retouren im Griff", d: "Rücksendungen und Erstattungen aus allen Kanälen an einem Ort. Auf Wunsch mit [eigenem Retourenportal](/retourenportal) für Ihre Käufer, für 7,99 € im Monat zusätzlich – alle [Preise](/preise) auf einen Blick.", tags: ["Erstattungen", "Retourenportal"] },
        { n: "[06]", t: "Fulfillment angebunden", d: "Aufträge können an einen Fulfillment-Dienstleister übergeben werden, der Rückmeldungen laufen wieder in NovaDash zusammen.", tags: ["LogoiX"] },
        { n: "[07]", t: "Bestände abgleichen", d: "Mengen aus NovaDash oder aus Ihrem Fulfillment-Lager gehen regelmäßig an Ihre Angebote bei eBay, nach der Freigabe auch bei Amazon. Verkäufe, Stornierungen und Retouren verändern den Bestand automatisch.", tags: ["Automatisch", "Fulfillment-Lager"] },
        { n: "[08]", t: "Salden und Auszahlungen", d: "Auszahlungen und Salden Ihres eBay-Kontos auf einen Blick. Nach der Freigabe durch Amazon sehen Sie auch Ihre Amazon-Auszahlungen und fordern sie direkt aus NovaDash an.", tags: ["Marktplatzkonten"] },
        { n: "[09]", t: "Rechnungen zu Ihren Bestellungen", d: "Mit der Erweiterung „Rechnungen“ erstellt NovaDash Rechnungen zu Ihren Bestellungen in Ihrem Namen – mit Umsatzsteuer je Position, Storno und Rechnungskorrektur sowie Export für Ihre Buchhaltung. Für Händler mit Sitz in Österreich oder Deutschland, für 7,99 € im Monat zusätzlich. Zollerklärungen werden auf Anfrage für Ihr Konto freigeschaltet.", tags: ["Erweiterung", "Österreich und Deutschland"] },
      ],
      amazon: {
        eyebrow: "// IHR VERKÄUFERKONTO",
        title: "Was NovaDash mit Ihrem Verkäuferkonto macht.",
        intro: "Für Händler, die bei Amazon verkaufen. Die Anbindung ist in Vorbereitung und wird freigeschaltet, sobald Amazon sie genehmigt hat; dieser Abschnitt beschreibt, was NovaDash dann mit Ihrem Verkäuferkonto macht. NovaDash verbindet sich über die Schnittstelle, die Amazon dafür bereitstellt, mit Ihrem Verkäuferkonto. Die Verbindung geben Sie selbst bei Amazon frei; NovaDash erhält nur die Berechtigungen, denen Sie zustimmen, und Sie können die Verbindung jederzeit trennen.",
        items: [
          { t: "Bestellungen importieren", d: "Neue Amazon-Bestellungen erscheinen automatisch in Ihrer Auftragsliste – mit Artikeln, Mengen und Lieferadresse. Stornierungswünsche von Käufern werden am Auftrag angezeigt." },
          { t: "Versandlabels erstellen", d: "Für Amazon-Bestellungen erzeugen Sie Versand- und Retourenlabels über Ihre verbundenen Versanddienste – einzeln oder für viele Aufträge auf einmal." },
          { t: "Versand bestätigen", d: "Nach dem Versand meldet NovaDash Sendungsnummer und Versanddienst an Amazon. Die Bestellung ist dort als versendet markiert, und Ihr Käufer kann die Sendung verfolgen." },
          { t: "Retouren verfolgen", d: "Amazon-Rücksendungen und Erstattungen werden übernommen und der ursprünglichen Bestellung zugeordnet. Sie sehen, ob eine Retoure noch offen oder schon erstattet ist." },
          { t: "Salden und Auszahlung", d: "Sie sehen Ihre Amazon-Abrechnungszeiträume und Auszahlungen und können eine Auszahlung auf die in Seller Central hinterlegte Auszahlungsmethode anfordern." },
          { t: "Bewertungen anfragen", d: "Auf Wunsch fordert NovaDash über die Funktion, die Amazon zum Anfordern von Bewertungen anbietet, eine Produkt- und Verkäuferbewertung an. Die Nachricht verschickt Amazon selbst; NovaDash verwendet dafür keine Kontaktdaten Ihrer Käufer." },
          { t: "Bestände abgleichen", d: "Ihre Bestände aus NovaDash oder aus Ihrem Fulfillment-Lager werden regelmäßig an Ihre Amazon-Angebote übertragen, damit Sie nicht mehr verkaufen, als auf Lager ist." },
          { t: "Rechnungen erstellen", d: "Mit der Erweiterung „Rechnungen“ erstellt NovaDash Rechnungen zu Amazon-Bestellungen in Ihrem Namen. Zollerklärungen werden auf Anfrage für Ihr Konto freigeschaltet." },
        ],
        data: "Name, Anschrift und Kontaktdaten Ihrer Käufer aus Amazon nutzt NovaDash nur für Versand, Retouren, Rechnungen und Zollerklärungen. Sie werden verschlüsselt gespeichert und 30 Tage nach der Zustellung gelöscht.",
        dataLink: "Details in der Datenschutzerklärung",
        trademark: "Amazon ist eine Marke der Amazon.com, Inc. oder ihrer verbundenen Unternehmen. Alle anderen genannten Namen sind Marken ihrer jeweiligen Inhaber. NovaDash ist ein eigenständiges Angebot und wird von Amazon weder betrieben noch empfohlen.",
      },
      security: {
        title: "Sicherheit ist eingebaut, nicht nachgerüstet.",
        items: [
          "Name, Straße, E-Mail-Adresse und Telefonnummer Ihrer Käufer werden mit AES-256-GCM verschlüsselt gespeichert.",
          "Name, Anschrift und Kontaktdaten der Käufer werden 30 Tage nach der Zustellung automatisch gelöscht.",
          "Zwei-Faktor-Anmeldung ist für alle Konten Pflicht.",
          "Server in einem Rechenzentrum in Helsinki, Finnland (EU); alle Verbindungen mit TLS 1.2 oder 1.3 verschlüsselt.",
          "Kein Verkauf von Daten, keine Werbung, keine Auswertung über Händler hinweg.",
        ],
      },
    },
    pricing: {
      eyebrow: "// PREISE",
      title: "Ein Preis. Alles drin.",
      subtitle: "Keine Staffeln nach Bestellvolumen, keine Aufpreise pro Marktplatz.",
      plan: {
        name: "NOVADASH",
        monthly: "39 €",
        monthlyUnit: "pro Monat",
        yearly: "oder 390 € pro Jahr – zwei Monate geschenkt",
        includes: ["Alle Marktplätze und Versanddienste", "Versandlabels und Retourenlabels", "[Print Client für den Etikettendrucker](/funktionen)", "Tracking-Rückmeldung an die Marktplätze", "Retouren und Erstattungen", "Zwei-Faktor-Anmeldung"],
        cta: "14 Tage kostenlos testen",
      },
      addons: [
        {
          name: "RETOURENPORTAL",
          price: "+ 7,99 € pro Monat",
          yearly: "oder 79,90 € pro Jahr",
          d: "Ihre Käufer melden Rücksendungen selbst an und erhalten das Retourenlabel direkt – ohne E-Mail-Pingpong. [So funktioniert das Retourenportal](/retourenportal).",
        },
        {
          name: "RECHNUNGEN",
          price: "+ 7,99 € pro Monat",
          yearly: "oder 79,90 € pro Jahr",
          d: "Rechnungen zu Ihren Bestellungen in Ihrem Namen – mit Umsatzsteuer je Position, Storno und Rechnungskorrektur sowie Export für Ihre Buchhaltung. Für Händler mit Sitz in Österreich oder Deutschland.",
        },
      ],
      notes: [
        "Preise inklusive Umsatzsteuer.",
        "14 Tage kostenlos testen, danach jederzeit zum Ende des laufenden Abrechnungszeitraums (Monat oder Jahr) kündbar.",
        "Versandkosten rechnen Sie wie bisher direkt mit Ihrem Versanddienstleister ab.",
      ],
    },
    about: {
      eyebrow: "// ÜBER UNS",
      title: "Aus dem Handel. Für den Handel.",
      subtitle: "NovaDash entsteht in Salzburg – aus der eigenen Erfahrung, Bestellungen von mehreren Marktplätzen gleichzeitig zu versenden.",
      blocks: [
        { t: "Warum es NovaDash gibt", d: "Wir haben selbst so angefangen: Verkauf auf Amazon und eBay, ohne Vorwissen. Die Etiketten kamen erst über Sendcloud, später über SendDrop, die Bestellungen standen in Excel-Listen, und jede Sendungsnummer wurde von Hand nachgetragen. Aus den Listen wurde Schritt für Schritt ein Programm, das diese Arbeit selbst erledigt. Die [Versandsoftware NovaDash](/) soll anderen Händlern diesen Umweg ersparen." },
        { t: "Für wen wir bauen", d: "Für Händler, die mit dem Online-Verkauf anfangen oder wachsen und Ordnung in ihre Bestellungen bringen wollen. NovaDash bleibt deshalb bewusst einfach: Verkaufskanäle verbinden, Bestellungen in einer Liste sehen, Labels drucken. Rechnungen zu Ihren Bestellungen gibt es als Erweiterung; Ihre Buchhaltung bleibt in dem Programm, das Sie dafür schon nutzen." },
        { t: "Wie wir arbeiten", d: "Wir bauen zuerst das, was im Versandalltag Zeit kostet, und prüfen jede Funktion mit echten Bestellungen von Pilot-Händlern, bevor sie für alle freigeschaltet wird." },
        { t: "Worauf Sie sich verlassen können", d: "Käuferdaten werden [verschlüsselt gespeichert](/funktionen) und 30 Tage nach der Zustellung gelöscht, die Server stehen in der EU, und jede Anbindung läuft über die Schnittstellen, die die Marktplätze dafür bereitstellen." },
      ],
      cta: "Kontakt aufnehmen",
    },
  },
  en: {
    features: {
      eyebrow: "// FEATURES",
      title: "Everything between order and parcel.",
      subtitle: "One workspace for orders, labels, printing, tracking and returns – for merchants selling on several marketplaces.",
      sections: [
        { n: "[01]", t: "Orders from every channel", d: "New orders from eBay, WooCommerce and Ecwid flow in automatically – sorted, searchable, without duplicates. Buyer cancellation requests show up right on the order.", tags: ["Marketplaces", "Online shops"] },
        { n: "[02]", t: "Shipping labels in batches", d: "Select orders, pick a carrier, create all labels at once – return labels included.", tags: ["DHL", "GLS", "Sendcloud", "SendDrop"] },
        { n: "[03]", t: "Printing without detours", d: "The NovaDash Print Client sends labels straight to your label printer. No downloading, no opening, no print dialog.", tags: ["Windows", "macOS"] },
        { n: "[04]", t: "Tracking flows back", d: "Tracking numbers go back to the marketplace automatically. Stuck shipments without a new status are flagged before the customer asks.", tags: ["Automatic feedback", "Shipment tracking"] },
        { n: "[05]", t: "Returns under control", d: "Returns and refunds from every channel in one place. Optionally with your own returns portal for buyers.", tags: ["Refunds", "Returns portal"] },
        { n: "[06]", t: "Fulfilment connected", d: "Orders can be handed to a fulfilment provider; its feedback comes back into NovaDash.", tags: ["LogoiX"] },
        { n: "[07]", t: "Stock in sync", d: "Quantities from NovaDash or your fulfilment warehouse go to your eBay listings regularly, and to Amazon once Amazon has approved the connection. Sales, cancellations and returns change stock automatically.", tags: ["Automatic", "Fulfilment warehouse"] },
        { n: "[08]", t: "Balances and payouts", d: "Payouts and balances of your eBay account at a glance. Once Amazon has approved the connection, you also see your Amazon payouts and request them straight from NovaDash.", tags: ["Marketplace accounts"] },
        { n: "[09]", t: "Invoices for your orders", d: "With the “Invoices” add-on, NovaDash creates invoices for your orders in your name – with VAT per line, cancellation and invoice correction, and an export for your accounting. For merchants established in Austria or Germany, for an extra €7.99 per month. Customs declarations are activated for your account on request.", tags: ["Add-on", "Austria and Germany"] },
      ],
      amazon: {
        eyebrow: "// YOUR SELLER ACCOUNT",
        title: "What NovaDash does with your seller account.",
        intro: "For businesses that sell on Amazon. The connection is in preparation and will be switched on once Amazon has approved it; this section describes what NovaDash will then do with your seller account. NovaDash connects to your seller account through the interface Amazon provides for this. You authorise the connection yourself at Amazon; NovaDash only receives the permissions you agree to, and you can disconnect at any time.",
        items: [
          { t: "Import orders", d: "New Amazon orders appear in your order list automatically – with items, quantities and delivery address. Buyer cancellation requests are shown on the order." },
          { t: "Create shipping labels", d: "For Amazon orders you create shipping and return labels through your connected carriers – one at a time or for many orders at once." },
          { t: "Confirm shipment", d: "After shipping, NovaDash reports the tracking number and carrier to Amazon. The order is marked as shipped there and your buyer can track the parcel." },
          { t: "Track returns", d: "Amazon returns and refunds are imported and matched to the original order. You see whether a return is still open or already refunded." },
          { t: "Balances and payout", d: "You see your Amazon settlement periods and payouts and can request a payout to the deposit method stored in Seller Central." },
          { t: "Request reviews", d: "If you wish, NovaDash requests a product and seller review through the function Amazon provides for requesting reviews. Amazon sends the message itself; NovaDash uses no buyer contact details for it." },
          { t: "Sync stock", d: "Your stock levels from NovaDash or your fulfilment warehouse are sent to your Amazon listings regularly, so you don't sell more than you have." },
          { t: "Create invoices", d: "With the “Invoices” add-on, NovaDash creates invoices for Amazon orders in your name. Customs declarations are activated for your account on request." },
        ],
        data: "NovaDash uses your buyers' name, address and contact details from Amazon only for shipping, returns, invoices and customs declarations. They are stored encrypted and deleted 30 days after delivery.",
        dataLink: "Details in the privacy policy",
        trademark: "Amazon is a trademark of Amazon.com, Inc. or its affiliates. All other names mentioned are trademarks of their respective owners. NovaDash is an independent offering and is neither operated nor endorsed by Amazon.",
      },
      security: {
        title: "Security built in, not bolted on.",
        items: [
          "Your buyers' name, street, email address and phone number are stored encrypted with AES-256-GCM.",
          "Buyers' name, address and contact details are deleted automatically 30 days after delivery.",
          "Two-factor sign-in is mandatory for every account.",
          "Servers in a data centre in Helsinki, Finland (EU); all connections encrypted with TLS 1.2 or 1.3.",
          "No sale of data, no advertising, no analysis across merchants.",
        ],
      },
    },
    pricing: {
      eyebrow: "// PRICING",
      title: "One price. Everything included.",
      subtitle: "No tiers by order volume, no surcharge per marketplace.",
      plan: {
        name: "NOVADASH",
        monthly: "€39",
        monthlyUnit: "per month",
        yearly: "or €390 per year – two months free",
        includes: ["All marketplaces and carriers", "Shipping and return labels", "Print Client for your label printer", "Tracking feedback to the marketplaces", "Returns and refunds", "Two-factor sign-in"],
        cta: "Start your 14-day free trial",
      },
      addons: [
        {
          name: "RETURNS PORTAL",
          price: "+ €7.99 per month",
          yearly: "or €79.90 per year",
          d: "Your buyers register returns themselves and get the return label straight away – no email ping-pong.",
        },
        {
          name: "INVOICES",
          price: "+ €7.99 per month",
          yearly: "or €79.90 per year",
          d: "Invoices for your orders in your name – with VAT per line, cancellation and invoice correction, and an export for your accounting. For merchants established in Austria or Germany.",
        },
      ],
      notes: [
        "Prices include VAT.",
        "Try free for 14 days, then cancel at any time to the end of the current billing period (month or year).",
        "Shipping costs are billed directly by your carrier, as before.",
      ],
    },
    about: {
      eyebrow: "// ABOUT",
      title: "From retail. For retail.",
      subtitle: "NovaDash is built in Salzburg – from first-hand experience of shipping orders from several marketplaces at once.",
      blocks: [
        { t: "Why NovaDash exists", d: "Selling on eBay, Amazon and your own shop means three back offices, printing from three portals and copying tracking numbers by hand. NovaDash brings that work into one place." },
        { t: "How we work", d: "We build what costs time in daily shipping first, and test every feature with real orders from pilot merchants before releasing it to everyone." },
        { t: "What you can rely on", d: "Buyer data is stored encrypted and deleted 30 days after delivery, the servers are in the EU, and every connection uses the interfaces the marketplaces provide for this." },
      ],
      cta: "Get in touch",
    },
  },
};
