// Copy for the subpages (design B and Signal; the classic design reuses the
// feature texts). Facts only: integrations, prices and data handling as they
// exist in the product (prices: Stripe billing plan, 2026-11; Amazon functions:
// the SP-API operations NovaDash calls, server/lib/integration-manifest.ts in
// josgelt/nova, checked 2026-12-02). Amazon is named only descriptively in
// running text (Solution Provider Portal Agreement §12.2): never in headings,
// eyebrows, tags or buttons, no logo, no partner/official wording.
// The Amazon section follows the application filed with Amazon on 2026-12-27
// (docs/amazon-registrierung-formularstand.md in josgelt/nova): in operation
// today with our own seller account, open to other sellers once Amazon has
// approved it. `items` = what runs today; `planned` = functions applied for
// that are not built yet. Never move a card from `planned` to `items` before
// the function is live, and never drop the status sentence of the intro.
// Cross-links are written as "[label](/path)" inside the German texts and
// rendered by components/b/RichText.

export const pagesB = {
  de: {
    features: {
      eyebrow: "// FUNKTIONEN",
      title: "Alles, was zwischen Bestellung und Paket passiert.",
      subtitle: "Ein Arbeitsplatz für Aufträge, Labels, Druck, Tracking und Retouren – für Händler, die auf mehreren Marktplätzen verkaufen.",
      sections: [
        { n: "[01]", t: "Aufträge aus allen Kanälen", d: "Neue Bestellungen von eBay und WooCommerce laufen automatisch ein – sortiert, durchsuchbar, ohne Doppelte. Stornierungswünsche von Käufern sind direkt am Auftrag sichtbar. Die Anbindung an Amazon läuft heute mit unserem eigenen Verkäuferkonto und wird für weitere Händler geöffnet, sobald Amazon sie freigegeben hat.", tags: ["Marktplätze", "Online-Shops"] },
        { n: "[02]", t: "Versandlabels in Serie", d: "Aufträge markieren, Versanddienst wählen, alle Labels auf einmal erzeugen: DHL, GLS und weitere über Ihr SendDrop- oder Sendcloud-Konto. Retourenlabels gibt es über Sendcloud. Wie das Schritt für Schritt geht, steht im Ratgeber [Versandetiketten in Serie drucken](/versandetiketten-drucken).", tags: ["SendDrop", "Sendcloud"] },
        { n: "[03]", t: "Drucken ohne Umweg", d: "Der NovaDash Print Client schickt Labels direkt an Ihren Etikettendrucker. Kein Herunterladen, kein Öffnen, kein Druckdialog.", tags: ["Windows", "macOS"] },
        { n: "[04]", t: "Tracking und Rückmeldung", d: "Sendungsnummern gehen [automatisch an den Marktplatz zurück](/sendungsnummern-uebertragen). Hängende Sendungen ohne neuen Status fallen auf, bevor der Kunde fragt.", tags: ["Automatische Rückmeldung", "Sendungsverfolgung"] },
        { n: "[05]", t: "Retouren im Griff", d: "Rücksendungen und Erstattungen aus allen Kanälen an einem Ort. Auf Wunsch mit [Retourenportal](/retourenportal) für die Käufer Ihres eigenen Shops, für 7,99 € netto im Monat zusätzlich (inkl. USt. 9,59 € in Österreich, 9,51 € in Deutschland) – alle [Preise](/preise) auf einen Blick.", tags: ["Erstattungen", "Retourenportal"] },
        { n: "[06]", t: "Fulfillment angebunden", d: "Aufträge können an einen Fulfillment-Dienstleister übergeben werden, der Rückmeldungen laufen wieder in NovaDash zusammen.", tags: ["LogoiX"] },
        { n: "[07]", t: "Bestände abgleichen", d: "Mengen aus NovaDash oder aus Ihrem Fulfillment-Lager gehen regelmäßig an Ihre Angebote bei eBay. Bei Amazon läuft derselbe Abgleich heute mit unserem eigenen Verkäuferkonto, für weitere Händler nach der Freigabe durch Amazon. Verkäufe, Stornierungen und Retouren verändern den Bestand automatisch.", tags: ["Automatisch", "Fulfillment-Lager"] },
        { n: "[08]", t: "Salden und Auszahlungen", d: "Auszahlungen und Salden Ihres eBay-Kontos auf einen Blick. Für Amazon ist dasselbe heute mit unserem eigenen Verkäuferkonto in Betrieb, samt Anforderung der Auszahlung direkt aus NovaDash; weitere Händler nutzen es, sobald Amazon die Anbindung freigegeben hat.", tags: ["Marktplatzkonten"] },
        { n: "[09]", t: "Rechnungen und Zollerklärungen", d: "NovaDash erstellt Rechnungen und Zollerklärungen zu Ihren Bestellungen in Ihrem Namen. Die Funktion wird auf Anfrage für Ihr Konto freigeschaltet.", tags: ["Auf Anfrage"] },
      ],
      amazon: {
        eyebrow: "// IHR VERKÄUFERKONTO",
        title: "Was NovaDash mit Ihrem Verkäuferkonto macht.",
        intro: "Für Händler, die bei Amazon verkaufen. Die Anbindung ist heute mit unserem eigenen Verkäuferkonto in Betrieb; für weitere Händler wird sie geöffnet, sobald Amazon sie freigegeben hat. NovaDash verbindet sich über die Schnittstelle, die Amazon dafür bereitstellt, mit Ihrem Verkäuferkonto. Die Verbindung geben Sie selbst bei Amazon frei; NovaDash erhält nur die Berechtigungen, denen Sie zustimmen, und fragt nie nach Ihrem Passwort für Seller Central. Sie können die Verbindung jederzeit trennen.",
        liveTitle: "Heute in Betrieb",
        liveNote: "Diese Funktionen laufen heute im täglichen Betrieb mit unserem eigenen Verkäuferkonto.",
        items: [
          { t: "Bestellungen importieren", d: "Neue Amazon-Bestellungen erscheinen automatisch in Ihrer Auftragsliste – mit Artikeln, Mengen und Lieferadresse. Stornierungswünsche von Käufern werden am Auftrag angezeigt." },
          { t: "Versandlabels erstellen", d: "Für Amazon-Bestellungen erzeugen Sie Versand- und Retourenlabels über Ihre verbundenen Versanddienste – einzeln oder für viele Aufträge auf einmal." },
          { t: "Versand bestätigen", d: "Nach dem Versand meldet NovaDash Sendungsnummer und Versanddienst an Amazon. Die Bestellung ist dort als versendet markiert, und Ihr Käufer kann die Sendung verfolgen." },
          { t: "Retouren verfolgen", d: "Amazon-Rücksendungen und Erstattungen werden übernommen und der ursprünglichen Bestellung zugeordnet. Sie sehen, ob eine Retoure noch offen oder schon erstattet ist." },
          { t: "Salden und Auszahlung", d: "Sie sehen Ihre Amazon-Abrechnungszeiträume und Auszahlungen und können eine Auszahlung auf die in Seller Central hinterlegte Auszahlungsmethode anfordern." },
          { t: "Bewertungen anfragen", d: "Auf Wunsch fordert NovaDash über die Funktion, die Amazon zum Anfordern von Bewertungen anbietet, eine Produkt- und Verkäuferbewertung an. Die Nachricht verschickt Amazon selbst; NovaDash verwendet dafür keine Kontaktdaten Ihrer Käufer." },
          { t: "Bestände abgleichen", d: "Ihre Bestände aus NovaDash oder aus Ihrem Fulfillment-Lager werden regelmäßig an Ihre Amazon-Angebote übertragen, damit Sie nicht mehr verkaufen, als auf Lager ist." },
          { t: "Rechnungen erstellen", d: "NovaDash erstellt Rechnungen und Zollerklärungen zu Amazon-Bestellungen in Ihrem Namen. Diese Funktion wird auf Anfrage für Ihr Konto freigeschaltet." },
        ],
        plannedTitle: "Geplant nach der Freigabe",
        plannedNote: "Für diese Funktionen hat NovaDash den Zugriff bei Amazon beantragt. Sie sind heute noch nicht verfügbar; NovaDash stellt sie nach der Freigabe schrittweise bereit.",
        planned: [
          { t: "Artikel und Preise", d: "NovaDash findet Ihre eigenen Artikel im Katalog von Amazon nach ASIN oder EAN und zeigt dazu die Preis- und Wettbewerbsdaten, die Amazon bereitstellt: Wettbewerbspreise, das hervorgehobene Angebot und die voraussichtlichen Gebühren." },
          { t: "Markenanalyse", d: "Umsatz und Seitenaufrufe je Artikel aus dem Verkaufs- und Besucherbericht von Amazon, auf der Analyse-Seite von NovaDash." },
          { t: "Kontozustand", d: "NovaDash liest die Berichte zu Verkäuferleistung und Verkäuferbewertungen, zeigt sie in der Übersicht und meldet sich, wenn sich der Zustand Ihres Verkäuferkontos ändert." },
          { t: "Rechnung an den Käufer", d: "Ihre Rechnung geht über das Nachrichtensystem von Amazon an den Käufer; dazu kommen die Nachrichten, die Amazon für Bestellungen vorgibt. Keine Werbung und kein Kontakt zu Käufern außerhalb dieses Nachrichtensystems." },
          { t: "Weiterer Paketdienst", d: "Amazon Shipping steht neben Ihren eigenen Versandverträgen als weiterer Paketdienst zur Wahl: Preise abfragen, Label kaufen, Sendung verfolgen." },
          { t: "Rechnung zur Bestellung hochladen", d: "Rechnungen, die Sie in NovaDash erstellen, werden zur Bestellung bei Amazon hochgeladen. Für korrekte Rechnungen und die Umsatzsteuer-Übersicht je Land liest NovaDash die Rechnungsdaten und Umsatzsteuerberichte, die Amazon dafür bereitstellt." },
          { t: "Hinweise im Verkäuferkonto", d: "NovaDash erinnert Sie in Seller Central, wenn die Freigabe der Verbindung bald abläuft oder die Verbindung Ihre Aufmerksamkeit braucht." },
          { t: "Lagerbestand und Anlieferungen", d: "Für Artikel, die Amazon für Sie lagert und versendet, zeigt NovaDash Bestand und Stand der Anlieferungen in der Bestandsübersicht. Das Vorratslager von Amazon (AWD) kommt dazu, sobald Amazon dessen Schnittstelle in Europa anbietet." },
        ],
        data: "Name, Anschrift und Kontaktdaten Ihrer Käufer aus Amazon nutzt NovaDash nur für Versand, Retouren, Rechnungen und Zollerklärungen. Sie werden verschlüsselt gespeichert, nicht per E-Mail verschickt und 30 Tage nach der Zustellung gelöscht.",
        dataLink: "Details in der Datenschutzerklärung",
        trademark: "Amazon und alle zugehörigen Marken sind Marken von Amazon.com, Inc. oder deren verbundenen Unternehmen. Alle anderen genannten Namen sind Marken ihrer jeweiligen Inhaber. NovaDash ist ein eigenständiges Angebot und wird von Amazon weder betrieben noch empfohlen.",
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
        // Net and gross in the same size: many customers pay the gross amount.
        monthly: [
          { price: "39 €", note: "netto pro Monat" },
          { price: "46,80 €", note: "inkl. 20 % USt. in Österreich" },
          { price: "46,41 €", note: "inkl. 19 % USt. in Deutschland" },
        ],
        yearly: "oder 390 € netto pro Jahr – zwei Monate geschenkt (inkl. USt. 468,00 € in Österreich, 464,10 € in Deutschland)",
        includes: ["Alle Marktplätze und Versanddienste", "Versandlabels, Retourenlabels über Sendcloud", "[Print Client für den Etikettendrucker](/funktionen)", "Tracking-Rückmeldung an die Marktplätze", "Retouren und Erstattungen", "Zwei-Faktor-Anmeldung"],
        cta: "14 Tage kostenlos testen",
      },
      addon: {
        name: "RETOURENPORTAL",
        monthly: [
          { price: "+ 7,99 €", note: "netto pro Monat" },
          { price: "+ 9,59 €", note: "inkl. 20 % USt. in Österreich" },
          { price: "+ 9,51 €", note: "inkl. 19 % USt. in Deutschland" },
        ],
        yearly: "oder 79,90 € netto pro Jahr (inkl. USt. 95,88 € in Österreich, 95,08 € in Deutschland)",
        d: "Die Käufer Ihres eigenen Shops melden Rücksendungen selbst an und erhalten das Retourenlabel direkt – ohne E-Mail-Pingpong. [So funktioniert das Retourenportal](/retourenportal).",
      },
      notes: [
        "NovaDash ist für alle, die gewerblich verkaufen: auch Kleinunternehmer, Nebengewerbe und Einsteiger, mit oder ohne UID-Nummer. Nicht für Verbraucher.",
        "Ohne UID-Nummer zahlen Sie den Preis inklusive Umsatzsteuer, mit UID-Nummer aus einem EU-Land den Nettopreis. Außerhalb der EU zeigt die Bezahlseite den Endbetrag.",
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
        { t: "Für wen wir bauen", d: "Für Händler, die mit dem Online-Verkauf anfangen oder wachsen und Ordnung in ihre Bestellungen bringen wollen. NovaDash bleibt deshalb bewusst einfach: Verkaufskanäle verbinden, Bestellungen in einer Liste sehen, Labels drucken. Rechnungen und Buchhaltung bleiben in dem Programm, das Sie dafür schon nutzen." },
        { t: "Wie wir arbeiten", d: "Wir bauen zuerst das, was im Versandalltag Zeit kostet, und nutzen NovaDash für unseren eigenen Versand." },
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
        { n: "[01]", t: "Orders from every channel", d: "New orders from eBay and WooCommerce flow in automatically – sorted, searchable, without duplicates. Buyer cancellation requests show up right on the order. The Amazon connection runs today with our own seller account and opens to other sellers once Amazon has approved it.", tags: ["Marketplaces", "Online shops"] },
        { n: "[02]", t: "Shipping labels in batches", d: "Select orders, pick a carrier, create all labels at once: DHL, GLS and others through your SendDrop or Sendcloud account. Return labels are available through Sendcloud.", tags: ["SendDrop", "Sendcloud"] },
        { n: "[03]", t: "Printing without detours", d: "The NovaDash Print Client sends labels straight to your label printer. No downloading, no opening, no print dialog.", tags: ["Windows", "macOS"] },
        { n: "[04]", t: "Tracking flows back", d: "Tracking numbers go back to the marketplace automatically. Stuck shipments without a new status are flagged before the customer asks.", tags: ["Automatic feedback", "Shipment tracking"] },
        { n: "[05]", t: "Returns under control", d: "Returns and refunds from every channel in one place. Optionally with a returns portal for the buyers of your own shop.", tags: ["Refunds", "Returns portal"] },
        { n: "[06]", t: "Fulfilment connected", d: "Orders can be handed to a fulfilment provider; its feedback comes back into NovaDash.", tags: ["LogoiX"] },
        { n: "[07]", t: "Stock in sync", d: "Quantities from NovaDash or your fulfilment warehouse go to your eBay listings regularly. For Amazon the same sync runs today with our own seller account, and for other sellers once Amazon has approved the connection. Sales, cancellations and returns change stock automatically.", tags: ["Automatic", "Fulfilment warehouse"] },
        { n: "[08]", t: "Balances and payouts", d: "Payouts and balances of your eBay account at a glance. For Amazon the same is in operation today with our own seller account, including the payout request straight from NovaDash; other sellers can use it once Amazon has approved the connection.", tags: ["Marketplace accounts"] },
        { n: "[09]", t: "Invoices and customs declarations", d: "NovaDash creates invoices and customs declarations for your orders in your name. The feature is activated for your account on request.", tags: ["On request"] },
      ],
      amazon: {
        eyebrow: "// YOUR SELLER ACCOUNT",
        title: "What NovaDash does with your seller account.",
        intro: "For businesses that sell on Amazon. The connection is in operation today with our own seller account; it opens to other sellers once Amazon has approved it. NovaDash connects to your seller account through the interface Amazon provides for this. You authorise the connection yourself at Amazon; NovaDash only receives the permissions you agree to and never asks for your Seller Central password. You can disconnect at any time.",
        liveTitle: "In operation today",
        liveNote: "These functions run today in daily operation with our own seller account.",
        items: [
          { t: "Import orders", d: "New Amazon orders appear in your order list automatically – with items, quantities and delivery address. Buyer cancellation requests are shown on the order." },
          { t: "Create shipping labels", d: "For Amazon orders you create shipping and return labels through your connected carriers – one at a time or for many orders at once." },
          { t: "Confirm shipment", d: "After shipping, NovaDash reports the tracking number and carrier to Amazon. The order is marked as shipped there and your buyer can track the parcel." },
          { t: "Track returns", d: "Amazon returns and refunds are imported and matched to the original order. You see whether a return is still open or already refunded." },
          { t: "Balances and payout", d: "You see your Amazon settlement periods and payouts and can request a payout to the deposit method stored in Seller Central." },
          { t: "Request reviews", d: "If you wish, NovaDash requests a product and seller review through the function Amazon provides for requesting reviews. Amazon sends the message itself; NovaDash uses no buyer contact details for it." },
          { t: "Sync stock", d: "Your stock levels from NovaDash or your fulfilment warehouse are sent to your Amazon listings regularly, so you don't sell more than you have." },
          { t: "Create invoices", d: "NovaDash creates invoices and customs declarations for Amazon orders in your name. This feature is activated for your account on request." },
        ],
        plannedTitle: "Planned after approval",
        plannedNote: "NovaDash has applied to Amazon for access to these functions. They are not available today; NovaDash will provide them step by step after approval.",
        planned: [
          { t: "Items and prices", d: "NovaDash finds your own products in Amazon's catalogue by ASIN or EAN and shows the pricing and competition data Amazon provides for them: competitive prices, the featured offer and estimated fees." },
          { t: "Brand analytics", d: "Sales and page views per item from Amazon's Sales and Traffic report, on NovaDash's analysis page." },
          { t: "Account health", d: "NovaDash reads the seller performance and seller feedback reports, shows them in the dashboard and alerts you when the status of your seller account changes." },
          { t: "Invoice to the buyer", d: "Your invoice goes to the buyer through Amazon's messaging system, along with the order messages Amazon predefines. No marketing and no contact with buyers outside that messaging system." },
          { t: "A further carrier", d: "Amazon Shipping is offered as a further carrier next to your own carrier contracts: get rates, buy the label, track the parcel." },
          { t: "Upload invoices to the order", d: "Invoices you issue in NovaDash are uploaded to the order at Amazon. For correct invoices and the VAT overview per country, NovaDash reads the invoice data and VAT reports Amazon provides for this." },
          { t: "Notices in your seller account", d: "NovaDash reminds you in Seller Central when the authorisation of the connection is about to expire or the connection needs your attention." },
          { t: "Stock and inbound shipments", d: "For items Amazon stores and ships for you, NovaDash shows stock and the status of inbound shipments in the stock overview. Amazon's bulk storage (AWD) is added once Amazon offers its interface in Europe." },
        ],
        data: "NovaDash uses your buyers' name, address and contact details from Amazon only for shipping, returns, invoices and customs declarations. They are stored encrypted, not sent by email and deleted 30 days after delivery.",
        dataLink: "Details in the privacy policy",
        trademark: "Amazon and all related marks are trademarks of Amazon.com, Inc. or its affiliates. All other names mentioned are trademarks of their respective owners. NovaDash is an independent offering and is neither operated nor endorsed by Amazon.",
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
        monthly: [
          { price: "€39", note: "net per month" },
          { price: "€46.80", note: "incl. 20% VAT in Austria" },
          { price: "€46.41", note: "incl. 19% VAT in Germany" },
        ],
        yearly: "or €390 net per year – two months free (incl. VAT €468.00 in Austria, €464.10 in Germany)",
        includes: ["All marketplaces and carriers", "Shipping labels, return labels through Sendcloud", "Print Client for your label printer", "Tracking feedback to the marketplaces", "Returns and refunds", "Two-factor sign-in"],
        cta: "Start your 14-day free trial",
      },
      addon: {
        name: "RETURNS PORTAL",
        monthly: [
          { price: "+ €7.99", note: "net per month" },
          { price: "+ €9.59", note: "incl. 20% VAT in Austria" },
          { price: "+ €9.51", note: "incl. 19% VAT in Germany" },
        ],
        yearly: "or €79.90 net per year (incl. VAT €95.88 in Austria, €95.08 in Germany)",
        d: "The buyers of your own shop register returns themselves and get the return label straight away – no email ping-pong.",
      },
      notes: [
        "NovaDash is for everyone who sells commercially: including small businesses, side businesses and beginners, with or without a VAT ID. Not for consumers.",
        "Without a VAT ID you pay the price including VAT, with a VAT ID from an EU country the net price. Outside the EU the checkout page shows the final amount.",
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
        { t: "How we work", d: "We build what costs time in daily shipping first, and use NovaDash for our own shipping." },
        { t: "What you can rely on", d: "Buyer data is stored encrypted and deleted 30 days after delivery, the servers are in the EU, and every connection uses the interfaces the marketplaces provide for this." },
      ],
      cta: "Get in touch",
    },
  },
};
