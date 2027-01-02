// Text for the question blocks on the home and pricing page and for the guide,
// comparison and returns-portal pages (src/pages/Guide.tsx). German only.
//
// Rules for everything in this file:
//  - Only facts the product has (checked against josgelt/nova on 2026-12-13:
//    batch labels up to 200 orders via Sendcloud or SendDrop, tracking feedback
//    on the change to "Versendet", stuck shipments after 5 days, returns portal
//    with order number + last name, labels through the merchant's Sendcloud
//    account) and facts read on the named source pages on the date given.
//  - Amazon only descriptively in running text, never in a heading, and never
//    as a connection merchants can use today (Solution Provider Portal
//    Agreement §12.2; not released yet). Status wording as in the application
//    filed with Amazon on 2026-12-27: in operation with our own seller account,
//    open to other sellers once Amazon has approved it.
//  - NovaDash does not write invoices as a standard feature (Josef, 2026-12-13):
//    never advertise it; say so plainly where a reader would expect it.
//  - No Österreichische Post as an integration (not planned, Josef 2026-12-13).
//  - Statements about competitors: only what their own website says, with the
//    address and the date, factual and verifiable (comparative advertising,
//    § 2a UWG). Re-read the sources before changing a number.
//  - Links as "[label](/path)", rendered by components/b/RichText.
import type { FaqItem } from "@/components/b/Faq";

const STAND = "13.12.2026";

// ---------------------------------------------------------------------------
// Home page: the questions a merchant asks before signing up
// ---------------------------------------------------------------------------
export const homeFaq: { eyebrow: string; title: string; items: FaqItem[] } = {
  eyebrow: "// FRAGEN UND ANTWORTEN",
  title: "Was Händler vor dem Start wissen wollen.",
  items: [
    {
      q: "Für wen ist NovaDash gedacht?",
      a: "NovaDash ist für kleine und mittlere Händler gedacht, die mit dem Online-Verkauf anfangen oder wachsen und Ordnung in ihre Bestellungen bringen wollen. Die Versandsoftware holt die Bestellungen aus eBay und dem eigenen Online-Shop in eine Liste und führt von dort auf geradem Weg bis zum gedruckten Versandlabel.",
      more: [
        "NovaDash ist bewusst schlank gehalten: keine Warenwirtschaft und kein Rechnungsprogramm, sondern Aufträge, Labels, Druck, Tracking und Retouren an einem Arbeitsplatz. Wer bisher mit Excel-Listen und mehreren Portalen arbeitet, ersetzt genau diese Handarbeit.",
        "NovaDash entsteht in Salzburg, aus der eigenen Erfahrung als Händler. Mehr dazu steht unter [Warum es NovaDash gibt](/ueber-uns).",
      ],
    },
    {
      q: "Welche Marktplätze, Shops und Versanddienste sind angebunden?",
      a: "Angebunden sind eBay und WooCommerce sowie die Versandplattformen SendDrop und Sendcloud, darüber unter anderem DHL und GLS. Aufträge lassen sich außerdem an den Fulfillment-Dienstleister LogoiX übergeben.",
      more: [
        "Die Anbindung an Amazon ist heute mit unserem eigenen Verkäuferkonto in Betrieb; für weitere Händler wird sie geöffnet, sobald Amazon sie freigegeben hat. Jede Anbindung läuft über die Schnittstellen, die die Marktplätze dafür bereitstellen; die Einzelheiten stehen unter [alle Funktionen von NovaDash](/funktionen).",
      ],
      table: {
        head: ["Bereich", "Angebunden"],
        rows: [
          ["Marktplätze und Shops", "eBay, WooCommerce"],
          ["Versanddienste", "SendDrop und Sendcloud, darüber unter anderem DHL und GLS"],
          ["Druck", "NovaDash Print Client für Windows und macOS"],
          ["Fulfillment", "LogoiX"],
        ],
      },
    },
    {
      q: "Wie drucke ich Versandetiketten für mehrere Kanäle in einem Durchgang?",
      a: "Sie markieren die Aufträge, wählen den Versanddienst und erzeugen alle Versandlabels auf einmal. Retourenlabels gibt es über Sendcloud. Der NovaDash Print Client schickt die Labels direkt an Ihren Etikettendrucker: kein Herunterladen, kein Öffnen, kein Druckdialog.",
      more: [
        "Ein Sammellauf fasst bis zu 200 Bestellungen. Den ganzen Ablauf zeigt der Ratgeber [Versandetiketten in Serie drucken](/versandetiketten-drucken).",
      ],
    },
    {
      q: "Wie kommen die Sendungsnummern zurück zu eBay und in den Shop?",
      a: "Die Sendungsnummern gehen automatisch an den Marktplatz zurück, sobald eine Bestellung als versendet gilt; Sie tragen nichts von Hand nach. Sendungen, die seit mehr als fünf Tagen ohne neuen Status hängen, fallen in NovaDash auf, bevor der Kunde fragt.",
      more: [
        "Wie die Rückmeldung im Einzelnen läuft, steht im Ratgeber [Sendungsnummern automatisch übertragen](/sendungsnummern-uebertragen).",
      ],
    },
    {
      q: "Wie laufen Retouren, und gibt es ein Retourenportal?",
      a: "Rücksendungen und Erstattungen aus allen Kanälen stehen in NovaDash an einem Ort. Auf Wunsch kommt ein Retourenportal für Ihren eigenen Shop dazu: Ihre Käufer melden die Rücksendung selbst an und erhalten das Retourenlabel direkt.",
      more: [
        "Das [Retourenportal](/retourenportal) kostet zusätzlich 7,99 € netto pro Monat oder 79,90 € netto pro Jahr. Inklusive Umsatzsteuer sind das im Monat 9,59 € in Österreich und 9,51 € in Deutschland.",
      ],
    },
    {
      q: "Was kostet NovaDash, und steigt der Preis mit der Bestellmenge?",
      a: "NovaDash kostet 39 € netto pro Monat, inklusive Umsatzsteuer 46,80 € in Österreich und 46,41 € in Deutschland. Der Preis ist fest: keine Staffeln nach Bestellvolumen und keine Aufpreise pro Marktplatz.",
      more: [
        "Im Jahr sind es 390 € netto, inklusive Umsatzsteuer 468,00 € in Österreich und 464,10 € in Deutschland. Eine UID-Nummer brauchen Sie nicht: NovaDash ist auch für Kleinunternehmer und Einsteiger da.",
        "Enthalten sind alle angebundenen Marktplätze und Versanddienste, Versandlabels, Retourenlabels über Sendcloud, der Print Client, die Rückmeldung der Sendungsnummern sowie Retouren und Erstattungen. Alle Angaben stehen auf der Seite [Preise](/preise).",
      ],
    },
    {
      q: "Wo liegen die Daten meiner Käufer?",
      a: "Die Server stehen in einem Rechenzentrum in Helsinki, Finnland, also in der EU. Name, Anschrift und Kontaktdaten Ihrer Käufer werden verschlüsselt gespeichert und 30 Tage nach der Zustellung automatisch gelöscht.",
      more: [
        "Die Anmeldung läuft für alle Konten mit Zwei-Faktor-Code. Ob alle Dienste gerade laufen, zeigt die öffentliche [Statusseite](/status).",
      ],
    },
    {
      q: "Wie starte ich mit NovaDash?",
      a: "Sie registrieren sich direkt und testen NovaDash 14 Tage kostenlos. Danach kostet es 39 € netto im Monat (inklusive Umsatzsteuer 46,80 € in Österreich, 46,41 € in Deutschland) und ist monatlich kündbar.",
      more: [
        "Wer lieber zuerst persönlich spricht, schreibt uns über das [Kontaktformular](/kontakt).",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Pricing page: "fixed monthly price" is what merchants and AI assistants ask
// ---------------------------------------------------------------------------
export const pricingFaq: { eyebrow: string; title: string; items: FaqItem[]; note: string } = {
  eyebrow: "// FESTER MONATSPREIS",
  title: "Versandsoftware mit festem Monatspreis: die häufigsten Fragen.",
  items: [
    {
      q: "Was kostet eine Versandsoftware mit festem Monatspreis?",
      a: "NovaDash kostet fest 39 € netto pro Monat, inklusive Umsatzsteuer 46,80 € in Österreich und 46,41 € in Deutschland. Der Preis hängt nicht von der Zahl Ihrer Bestellungen ab: Ob 50 oder 2.000 Pakete im Monat, der Betrag bleibt gleich.",
      more: [
        `Viele Versand- und Multichannel-Programme rechnen dagegen nach Bestellmenge ab. Ein Beispiel ist Billbee: Laut Preisrechner auf billbee.io kostet es 48 € netto im Monat bei 100 Bestellungen, 125 € bei 500 und 171 € bei 1.000 (Stand ${STAND}). Den sachlichen Vergleich finden Sie unter [Billbee-Alternative](/billbee-alternative).`,
      ],
    },
    {
      q: "Kann ich NovaDash als Kleinunternehmer ohne UID-Nummer nutzen?",
      a: "Ja. NovaDash ist für alle, die gewerblich verkaufen, auch für Kleinunternehmer, im Nebengewerbe und für Einsteiger. Eine UID-Nummer brauchen Sie nicht, und ohne Firmennamen genügt Ihr eigener Name.",
      more: [
        "Ohne UID-Nummer zahlen Sie den Preis inklusive Umsatzsteuer: 46,80 € im Monat in Österreich, 46,41 € in Deutschland. Das Feld für die Steuer-ID lassen Sie beim Bezahlen einfach frei.",
        "Mit UID-Nummer werden 39 € abgebucht. Die Umsatzsteuer darauf schulden Sie dann Ihrem Finanzamt selbst (Reverse Charge). Regelbesteuerte Händler ziehen sie in der Regel gleich wieder als Vorsteuer ab, Kleinunternehmer nicht.",
      ],
    },
    {
      q: "Steigt der Preis, wenn ich mehr Bestellungen habe?",
      a: "Nein. Es gibt keine Staffeln nach Bestellvolumen und keine Aufpreise je Marktplatz oder Versanddienst.",
      more: [
        "Die Versandkosten selbst rechnen Sie wie bisher direkt mit Ihrem Versanddienstleister ab; sie sind nicht Teil des NovaDash-Preises.",
      ],
    },
    {
      q: "Was ist im Preis enthalten, und was nicht?",
      a: "Enthalten sind alle angebundenen Marktplätze, Shops und Versanddienste, Versandlabels in Serie, Retourenlabels über Sendcloud, der Print Client für den Etikettendrucker, die Rückmeldung der Sendungsnummern sowie Retouren und Erstattungen.",
      more: [
        "Nicht enthalten ist das [Retourenportal für Käufer](/retourenportal): Es kostet zusätzlich 7,99 € netto pro Monat (inkl. USt. 9,59 € in Österreich, 9,51 € in Deutschland) oder 79,90 € netto pro Jahr. NovaDash ist außerdem kein Rechnungsprogramm; Rechnungen gehören nicht zum Standardumfang.",
      ],
    },
    {
      q: "Gibt es eine Mindestlaufzeit?",
      a: "Nein. Sie testen 14 Tage kostenlos und können danach jederzeit zum Ende des laufenden Abrechnungszeitraums kündigen, also zum Monats- oder Jahresende.",
    },
    {
      q: "Ab wie vielen Bestellungen lohnt sich ein fester Preis?",
      a: `Ein fester Preis lohnt sich, sobald ein mengenabhängiger Tarif darüber liegt. Gegenüber Billbee ist das laut dessen Preisrechner bei 100 Bestellungen im Monat der Fall: 48 € netto dort, 39 € netto hier (Stand ${STAND}).`,
      more: [
        "Bei sehr wenigen Bestellungen ist ein mengenabhängiger Tarif günstiger: Billbee nennt eine Mindestgebühr von 9 € netto und 33 € netto bei 50 Bestellungen. Rechnen Sie mit Ihrer eigenen Bestellzahl.",
      ],
    },
  ],
  note: `Angaben zu Billbee: Preisrechner auf [billbee.io/preis](https://www.billbee.io/preis), abgerufen am ${STAND}, Nettopreise zuzüglich Mehrwertsteuer. Billbee ist eine Marke ihres Inhabers; NovaDash steht in keiner Verbindung zu Billbee.`,
};

// ---------------------------------------------------------------------------
// Guide, comparison and returns-portal pages
// ---------------------------------------------------------------------------
export interface GuideSection {
  /** Heading; a question where the section answers one. */
  h: string;
  /** Paragraphs; the first one answers the heading directly. */
  p: string[];
  steps?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
  /** Paragraphs after the list or table. */
  after?: string[];
}

export interface GuideContent {
  /** Key below translations.<lang>.seo */
  seo: "guideLabels" | "guideTracking" | "billbee" | "returnsPortal";
  eyebrow: string;
  title: string;
  lead: string;
  updated: string;
  /** ISO dates for the Article structured data. */
  published: string;
  modified: string;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
  sections: GuideSection[];
  sources?: { title: string; items: { label: string; url: string }[]; note?: string };
  relatedTitle: string;
  related: { href: string; label: string; hint: string }[];
  cta: { title: string; text: string; button: string };
}

const CTA = {
  title: "Weniger Tabs. Mehr Pakete.",
  text: "14 Tage kostenlos testen, danach 39 € netto im Monat (inkl. USt. 46,80 € in Österreich, 46,41 € in Deutschland), monatlich kündbar. Für alle, die gewerblich verkaufen, auch Kleinunternehmer und Einsteiger ohne UID-Nummer.",
  button: "14 Tage kostenlos testen",
};

const SAMPLE_IMAGE = {
  src: "/images/novadash-auftragsliste.png",
  alt: "Auftragsliste in NovaDash mit Bestellungen aus eBay und WooCommerce und den Status Offen, Label, Gedruckt und Versendet",
  caption: "Beispielansicht mit erfundenen Aufträgen: alle Kanäle in einer Liste, jeder Auftrag mit Versanddienst und Status.",
  width: 1200,
  height: 675,
};

const LINK = {
  labels: { href: "/versandetiketten-drucken", label: "Versandetiketten in Serie drucken", hint: "Der Ablauf vom Auftrag bis zum gedruckten Etikett." },
  tracking: { href: "/sendungsnummern-uebertragen", label: "Sendungsnummern automatisch übertragen", hint: "Wie die Nummer ohne Handarbeit zu eBay und in den Shop kommt." },
  returns: { href: "/retourenportal", label: "Retourenportal für Käufer", hint: "Rücksendung anmelden, Label sofort, 7,99 € netto im Monat (inkl. USt. AT 9,59 €, DE 9,51 €)." },
  billbee: { href: "/billbee-alternative", label: "Billbee-Alternative", hint: "Sachlicher Vergleich mit Quellen." },
  pricing: { href: "/preise", label: "Preise", hint: "39 € netto im Monat (inkl. USt. AT 46,80 €, DE 46,41 €), keine Staffeln." },
  features: { href: "/funktionen", label: "Alle Funktionen", hint: "Aufträge, Labels, Druck, Tracking, Retouren." },
};

export type GuideId = "labels" | "tracking" | "returnsPortal" | "billbee";

export const guides: Record<GuideId, GuideContent> = {
  // -------------------------------------------------------------------------
  labels: {
    seo: "guideLabels",
    eyebrow: "// RATGEBER",
    title: "Versandetiketten in Serie drucken: für eBay und den eigenen Shop.",
    lead: "Wer täglich mehr als eine Handvoll Pakete verschickt, verliert die meiste Zeit am Etikett: Bestellung öffnen, Adresse prüfen, Label kaufen, PDF öffnen, drucken. So drucken Sie Versandetiketten für viele Bestellungen in einem Durchgang.",
    updated: `Stand: ${STAND}`,
    published: "2026-12-13",
    modified: "2026-12-28",
    image: SAMPLE_IMAGE,
    sections: [
      {
        h: "Wie drucke ich Versandetiketten für viele Bestellungen auf einmal?",
        p: [
          "Sie brauchen alle offenen Bestellungen in einer Liste, einen Versanddienst, der Etiketten über eine Schnittstelle ausgibt, und einen Drucker, der sie ohne Umweg annimmt. Dann markieren Sie die Aufträge, erzeugen alle Etiketten in einem Lauf und drucken sie gesammelt.",
          "Dorthin führen zwei Wege: das Etiketten-Werkzeug des Marktplatzes oder eine Versandsoftware, die alle Verkaufskanäle zusammenführt. Welcher passt, hängt vor allem davon ab, ob Sie auf einem oder auf mehreren Kanälen verkaufen.",
        ],
      },
      {
        h: "Wie drucke ich Versandetiketten direkt bei eBay?",
        p: [
          "In Mein eBay unter „Verkauft“ erstellen und drucken Sie Versandetiketten für die Deutsche Post, DHL, DPD und Hermes. Die Sendungsnummer lädt eBay dabei automatisch hoch.",
          "Einen speziellen Drucker brauchen Sie laut eBay nicht: Das Etikett lässt sich auf normalem A4-Papier drucken, für DHL und DPD auch im Format 4 × 6 Zoll. Wer nur auf eBay verkauft, kommt damit gut aus.",
          "Die Grenze dieses Wegs: Er gilt nur für eBay-Bestellungen. Für Bestellungen aus dem eigenen Shop brauchen Sie ein zweites Werkzeug, und Sie drucken wieder aus zwei Portalen.",
        ],
      },
      {
        h: "Wann lohnt sich eine Versandsoftware?",
        p: [
          "Eine Versandsoftware lohnt sich ab dem zweiten Verkaufskanal. Sie holt die Bestellungen aller Kanäle in eine Liste, sodass Sie nur noch an einer Stelle Etiketten erzeugen und drucken.",
        ],
        list: [
          "Sie drucken Etiketten aus zwei oder mehr Portalen.",
          "Sie laden jedes Etikett als PDF herunter und öffnen es einzeln.",
          "Sie tippen Sendungsnummern von Hand in den Shop.",
          "Sie versenden über Sendcloud oder SendDrop und wollen deren Tarife für alle Kanäle nutzen.",
        ],
      },
      {
        h: "Wie funktioniert der Seriendruck in NovaDash?",
        p: [
          "In NovaDash markieren Sie die Aufträge, wählen den Versanddienst und starten einen Sammellauf für bis zu 200 Bestellungen. Die fertigen Etiketten drucken Sie mit einem Klick gesammelt am Etikettendrucker.",
        ],
        steps: [
          "Bestellungen laufen ein: NovaDash holt neue Bestellungen aus eBay und WooCommerce stündlich ab und zeigt sie in einer Liste.",
          "Aufträge markieren: alle offenen oder eine Auswahl.",
          "Versanddienst wählen: Die Etiketten entstehen über Ihr Sendcloud- oder SendDrop-Konto; darüber laufen unter anderem DHL und GLS.",
          "Sammellauf starten: Der Lauf arbeitet im Hintergrund. Am Ende steht eine Bilanz, wie viele Etiketten erstellt, übersprungen oder fehlgeschlagen sind, mit Grund je Bestellung.",
          "Drucken: Der NovaDash Print Client schickt die Etiketten direkt an Ihren Etikettendrucker, ohne Herunterladen und ohne Druckdialog.",
          "Abschließen: Sobald die Bestellung als versendet gilt, geht die Sendungsnummer [automatisch an den Marktplatz zurück](/sendungsnummern-uebertragen).",
        ],
      },
      {
        h: "Welches Format und welchen Drucker brauche ich?",
        p: [
          "Üblich ist das Etikettenformat 100 × 150 mm, etwa A6, auf einem Thermo-Etikettendrucker. NovaDash liefert die Etiketten als PDF und passt sie für den Druck auf A6 (105 × 148 mm) oder 100 × 150 mm ein.",
          "Ein Thermodrucker braucht weder Tinte noch Toner und druckt direkt auf selbstklebende Etiketten. Für wenige Pakete am Tag reicht auch ein normaler Drucker mit A4-Papier.",
        ],
      },
      {
        h: "Was passiert, wenn ein Etikett im Sammellauf fehlschlägt?",
        p: [
          "Ein einzelner Fehler hält den Lauf nicht auf. NovaDash behandelt jede Bestellung für sich und nennt am Ende den Grund je Bestellung, zum Beispiel eine vom Versanddienst abgelehnte Adresse oder ein fehlendes Produktgewicht.",
          "Bestellungen, die schon ein Etikett haben, werden übersprungen. So entsteht kein Etikett doppelt.",
        ],
      },
      {
        h: "Was kostet der Seriendruck?",
        p: [
          "NovaDash kostet fest 39 € netto pro Monat (inkl. USt. 46,80 € in Österreich, 46,41 € in Deutschland), unabhängig von der Zahl der Etiketten. Die Versandkosten selbst rechnen Sie wie bisher mit Ihrem Versanddienst ab.",
          "Alle Angaben stehen auf der Seite [Preise](/preise).",
        ],
      },
    ],
    sources: {
      title: "Quellen",
      items: [
        { label: `eBay-Hilfe „Versandetiketten drucken oder stornieren“, abgerufen am ${STAND}`, url: "https://www.ebay.de/help/default/default/versandetiketten-bei-ebay-kaufen-und-drucken?id=4157" },
      ],
      note: "eBay, DHL, DPD, Hermes, Sendcloud und SendDrop sind Marken ihrer jeweiligen Inhaber.",
    },
    relatedTitle: "Weiterlesen",
    related: [LINK.tracking, LINK.returns, LINK.features],
    cta: CTA,
  },

  // -------------------------------------------------------------------------
  tracking: {
    seo: "guideTracking",
    eyebrow: "// RATGEBER",
    title: "Sendungsnummern automatisch an eBay übertragen.",
    lead: "Jede Sendungsnummer, die Sie von Hand eintragen, kostet Zeit und ist eine Fehlerquelle. So kommt die Nummer ohne Handarbeit zu eBay und in Ihren Shop.",
    updated: `Stand: ${STAND}`,
    published: "2026-12-13",
    modified: "2026-12-28",
    sections: [
      {
        h: "Wie kommt die Sendungsnummer automatisch zu eBay?",
        p: [
          "Die Sendungsnummer kommt automatisch zu eBay, wenn das Programm, das das Etikett erzeugt, sie über die eBay-Schnittstelle zurückmeldet. Das leistet eBays eigenes Etiketten-Werkzeug für dort gekaufte Etiketten und eine Versandsoftware für alle anderen.",
          "Wer Etiketten außerhalb von eBay kauft, etwa mit dem eigenen Vertrag bei einem Paketdienst, muss die Nummer sonst selbst eintragen.",
        ],
      },
      {
        h: "Wie trage ich eine Sendungsnummer bei eBay von Hand ein?",
        p: [
          "Sie laden die Sendungsnummer in Mein eBay oder im Verkäufer-Cockpit Pro bei der Bestellung hoch; möglich sind bis zu sechs Sendungsnummern je Bestellung. Der Artikel wird dadurch automatisch als verschickt markiert.",
          "Bei einer Handvoll Paketen ist das schnell erledigt. Bei dreißig Paketen am Tag sind es dreißig Nummern, die fehlerfrei abgetippt oder kopiert werden müssen.",
        ],
      },
      {
        h: "Warum sollte die Sendungsnummer schnell bei eBay stehen?",
        p: [
          "Die Sendungsnummer schützt Sie bei Anfragen wegen nicht erhaltener Artikel, und Ihr Käufer sieht, wo sein Paket ist. eBay weist außerdem darauf hin, dass Versandunternehmen Sendungsdaten nur innerhalb einer bestimmten Frist liefern.",
          "Wer die Nummer spät hochlädt, riskiert also eine Sendungsverfolgung ohne Daten. Prüfen Sie in diesem Fall zuerst, ob Nummer und Versandunternehmen richtig eingetragen sind.",
        ],
      },
      {
        h: "Wie überträgt NovaDash die Sendungsnummern?",
        p: [
          "NovaDash meldet Sendungsnummer und Versanddienst an eBay, sobald eine Bestellung als versendet gilt. Sie tragen nichts von Hand nach.",
        ],
        list: [
          "Auslöser ist der Wechsel auf „Versendet“: Er erfolgt, sobald Versanddienst, Sendungsnummer und Versanddatum vorliegen, oder über die Sammel-Versandbestätigung für viele Aufträge.",
          "Gemeldet werden Sendungsnummer und Versanddienst, damit eBay die Sendung dem richtigen Unternehmen zuordnet.",
          "Schlägt eine Meldung fehl, erhalten Sie eine Benachrichtigung und sehen, welche Bestellung betroffen ist.",
        ],
        after: [
          "Das Etikett selbst entsteht vorher im Sammellauf; wie das geht, zeigt der Ratgeber [Versandetiketten in Serie drucken](/versandetiketten-drucken).",
        ],
      },
      {
        h: "Geht das auch für den eigenen Online-Shop?",
        p: [
          "Ja. Für WooCommerce geht die Sendungsnummer an den Shop, sobald die Rückmeldung für Ihren Shop eingeschaltet ist.",
          "Bei Amazon bestätigt NovaDash den Versand auf dieselbe Weise – heute mit unserem eigenen Verkäuferkonto, für weitere Händler, sobald Amazon die Anbindung freigegeben hat.",
        ],
      },
      {
        h: "Woran merke ich, dass eine Sendung hängt?",
        p: [
          "NovaDash prüft stündlich den Status Ihrer Sendungen. Gibt es seit mehr als fünf Tagen kein neues Ereignis, gilt die Sendung als hängend und fällt in NovaDash auf, bevor der Käufer nachfragt.",
        ],
      },
    ],
    sources: {
      title: "Quellen",
      items: [
        { label: `eBay-Hilfe „Sendungsverfolgung für verschickte Artikel hinzufügen“, abgerufen am ${STAND}`, url: "https://www.ebay.de/help/selling/shipping-items/sendungsverfolgung-fr-verschickte-artikel-hinzufgen?id=4088" },
        { label: `eBay-Hilfe „Versandetiketten drucken oder stornieren“, abgerufen am ${STAND}`, url: "https://www.ebay.de/help/default/default/versandetiketten-bei-ebay-kaufen-und-drucken?id=4157" },
      ],
      note: "eBay und WooCommerce sind Marken ihrer jeweiligen Inhaber. Amazon und alle zugehörigen Marken sind Marken von Amazon.com, Inc. oder deren verbundenen Unternehmen; NovaDash wird von Amazon weder betrieben noch empfohlen.",
    },
    relatedTitle: "Weiterlesen",
    related: [LINK.labels, LINK.returns, LINK.pricing],
    cta: CTA,
  },

  // -------------------------------------------------------------------------
  returnsPortal: {
    seo: "returnsPortal",
    eyebrow: "// RETOURENPORTAL",
    title: "Retourenportal für Ihren eigenen Online-Shop.",
    lead: "Mit dem Retourenportal melden die Käufer Ihres Shops eine Rücksendung selbst an und erhalten das Retourenlabel sofort. Sie beantworten keine Retouren-Mails mehr einzeln.",
    updated: `Stand: ${STAND}`,
    published: "2026-12-13",
    modified: "2026-12-28",
    sections: [
      {
        h: "Was ist ein Retourenportal?",
        p: [
          "Ein Retourenportal ist eine Webseite, auf der Käufer ihre Rücksendung selbst anmelden und ein Retourenlabel erhalten. Der Händler muss dafür weder eine E-Mail beantworten noch ein Label von Hand erzeugen.",
        ],
      },
      {
        h: "Wie funktioniert das Retourenportal von NovaDash?",
        p: [
          "Der Käufer gibt Bestellnummer und Nachnamen ein, wählt die Artikel aus und erhält sofort ein Retourenlabel als PDF samt Link zur Sendungsverfolgung. In NovaDash erscheint die Retoure automatisch mit Sendungsnummer und Labelkosten.",
        ],
        steps: [
          "Sie geben Ihren Käufern den Link zu Ihrem Retourenportal, zum Beispiel in der Versandmail oder auf dem Lieferschein.",
          "Der Käufer meldet sich mit Bestellnummer und Nachnamen an. Ein Kundenkonto braucht er nicht.",
          "Er wählt die Artikel, die zurückgehen, und gibt das Paketgewicht an. Wählbar sind nur bereits versendete Artikel ohne laufende Retoure.",
          "Das Retourenlabel entsteht sofort als PDF, über Ihr Sendcloud-Konto und mit der Versandart, die Sie je Land festgelegt haben.",
          "In NovaDash steht die Retoure mit Status, Sendungsnummer und Labelkosten in Ihrer Retourenliste.",
        ],
      },
      {
        h: "Für welche Bestellungen gilt das Portal?",
        p: [
          "Das Portal ist für Bestellungen aus Ihrem eigenen Shop mit WooCommerce gedacht. Voraussetzung ist, dass die Bestellung als versendet markiert ist.",
          "Käufer auf eBay melden ihre Rückgabe bei eBay an, denn dort laufen Käuferschutz und Erstattung. In NovaDash sehen Sie diese Retouren in derselben Liste.",
          "Für Aufträge, die über den Fulfillment-Dienstleister LogoiX laufen, erhält der Käufer statt des Labels den Link zur LogoiX-Retoure.",
        ],
      },
      {
        h: "Was kostet das Retourenportal?",
        p: [
          "Das Retourenportal kostet 7,99 € netto pro Monat oder 79,90 € netto pro Jahr, zusätzlich zu NovaDash für 39 € netto pro Monat. Inklusive Umsatzsteuer sind das im Monat 9,59 € und 46,80 € in Österreich, 9,51 € und 46,41 € in Deutschland.",
          "Die Kosten für das Retourenlabel selbst trägt der Händler; sie laufen über Ihr Sendcloud-Konto. Alle Angaben stehen auf der Seite [Preise](/preise).",
        ],
      },
      {
        h: "Für wen passt das Portal, und für wen nicht?",
        p: [
          "Das Portal passt für Händler, die Rücksendungen ohne Schriftverkehr abwickeln wollen: Der Käufer bekommt sein Label sofort, Sie sehen jede Retoure in einer Liste. Es fragt keinen Rücksendegrund ab, prüft keine Rücksendefrist und erstattet kein Geld.",
          "Die Erstattung lösen Sie wie bisher beim Marktplatz oder in Ihrem Shop aus. Das Portal ist auf Deutsch und trägt das NovaDash-Logo.",
          "Wer Rücksendegründe auswerten, das Portal im eigenen Design führen oder einen Umtausch anbieten will, braucht ein spezialisiertes Retourenwerkzeug.",
        ],
      },
      {
        h: "Wie richte ich das Retourenportal ein?",
        p: [
          "Sie buchen das Retourenportal als Zusatz zu Ihrem NovaDash-Abo, verbinden Ihr Sendcloud-Konto und legen Rücksendeadresse und Versandart je Land fest. Danach hat Ihr Portal eine eigene Adresse, die Sie an Ihre Käufer weitergeben.",
          "Wie Retouren aus den Marktplätzen selbst in NovaDash zusammenlaufen, steht unter [alle Funktionen](/funktionen).",
        ],
      },
    ],
    sources: {
      title: "Hinweis",
      items: [],
      note: "eBay, WooCommerce, Sendcloud und LogoiX sind Marken ihrer jeweiligen Inhaber.",
    },
    relatedTitle: "Weiterlesen",
    related: [LINK.pricing, LINK.labels, LINK.tracking],
    cta: CTA,
  },

  // -------------------------------------------------------------------------
  billbee: {
    seo: "billbee",
    eyebrow: "// VERGLEICH",
    title: "Billbee-Alternative mit festem Monatspreis.",
    lead: "NovaDash und Billbee lösen ähnliche Aufgaben mit unterschiedlichem Zuschnitt. Dieser Vergleich nennt Preise und Funktionen beider Seiten mit Quelle und sagt offen, für wen Billbee die bessere Wahl ist.",
    updated: `Stand: ${STAND}`,
    published: "2026-12-13",
    modified: "2026-12-28",
    sections: [
      {
        h: "Was ist eine gute Alternative zu Billbee?",
        p: [
          "Das hängt davon ab, was Sie brauchen. Wer vor allem versendet und einen festen Preis statt einer Abrechnung nach Bestellmenge sucht, findet in NovaDash eine Alternative für 39 € netto im Monat (inkl. USt. 46,80 € in Österreich, 46,41 € in Deutschland). Wer Rechnungen, Buchhaltungsexport und viele Schnittstellen braucht, ist bei Billbee besser aufgehoben.",
        ],
      },
      {
        h: "Worin unterscheiden sich NovaDash und Billbee?",
        p: [
          "Billbee ist ein Komplettpaket für die Auftragsabwicklung mit Rechnungen, Bestandsverwaltung und über 150 Schnittstellen, abgerechnet nach Bestellmenge. NovaDash konzentriert sich auf den Versand: Aufträge sammeln, Labels in Serie, Druck, Sendungsnummern und Retouren, zu einem festen Preis.",
        ],
        table: {
          head: ["Merkmal", "NovaDash", "Billbee"],
          rows: [
            ["Preismodell", "Fest: 39 € pro Monat oder 390 € pro Jahr, netto", "Nach Bestellmenge, Mindestgebühr 9 € pro Monat, netto"],
            ["Bei 100 Bestellungen im Monat", "39 € netto", "48 € netto"],
            ["Bei 500 Bestellungen im Monat", "39 € netto", "125 € netto"],
            ["Bei 1.000 Bestellungen im Monat", "39 € netto", "171 € netto"],
            ["Kostenlos testen", "14 Tage", "30 Tage"],
            ["Mindestlaufzeit", "Keine, monatlich kündbar", "Keine"],
            ["Verkaufskanäle", "eBay, WooCommerce", "Über 150 Schnittstellen, darunter Amazon, eBay, Shopify und WooCommerce"],
            ["Versandlabels", "In Serie über Sendcloud und SendDrop, darüber unter anderem DHL und GLS", "Für DHL, DPD, Hermes und weitere direkt aus Billbee"],
            ["Sendungsnummern zurückmelden", "Ja, automatisch", "Ja, automatisch"],
            ["Rechnungen", "Nicht im Standardumfang", "Ja, automatisch, mit DATEV-Export"],
            ["Bestände", "Abgleich mit den eBay-Angeboten", "Abgleich über die angebundenen Shops und Marktplätze"],
          ],
        },
        after: [
          "Die Anbindung von NovaDash an Amazon läuft heute nur mit unserem eigenen Verkäuferkonto; für weitere Händler ist sie verfügbar, sobald Amazon sie freigegeben hat.",
        ],
      },
      {
        h: "Was kostet Billbee im Vergleich zu NovaDash?",
        p: [
          "Billbee rechnet nach der Zahl der Bestellungen ab, NovaDash kostet immer gleich viel. Laut Preisrechner auf billbee.io zahlen Sie dort 48 € netto im Monat bei 100 Bestellungen, 125 € bei 500 und 229 € bei 2.000; NovaDash kostet in allen drei Fällen 39 € netto.",
          "Bei wenigen Bestellungen dreht sich das Bild: Billbee nennt eine Mindestgebühr von 9 € netto und 33 € netto bei 50 Bestellungen. Als Bestellung zählt Billbee auch Erstattungen und Rechnungskorrekturen.",
          `Alle Preise netto zuzüglich Umsatzsteuer, Billbee-Preise mit Stand ${STAND}. Was NovaDash enthält, steht auf der Seite [Preise](/preise).`,
        ],
      },
      {
        h: "Erstellt NovaDash Rechnungen wie Billbee?",
        p: [
          "Nein. NovaDash ist kein Rechnungsprogramm, Rechnungen gehören nicht zum Standardumfang. Billbee erstellt Rechnungen und Lieferscheine automatisch und bereitet die Buchhaltung per DATEV-Export vor.",
          "Wenn Sie Rechnungen je Bestellung automatisch brauchen, nutzen Sie dafür weiter Ihr Rechnungsprogramm oder bleiben bei Billbee.",
        ],
      },
      {
        h: "Für wen ist Billbee die bessere Wahl?",
        p: [
          "Billbee ist die bessere Wahl, wenn Sie mehr als den Versand in einem Programm erledigen wollen oder nur wenige Bestellungen im Monat haben.",
        ],
        list: [
          "Sie brauchen Rechnungen, Lieferscheine und einen Buchhaltungsexport aus einem Programm.",
          "Sie verkaufen auf Kanälen, die NovaDash heute noch nicht für alle Händler geöffnet hat, etwa Amazon oder Shopify.",
          "Sie haben wenige Bestellungen im Monat; dann ist die Abrechnung nach Menge günstiger.",
          "Sie wollen Abläufe mit eigenen Wenn-dann-Regeln automatisieren.",
        ],
      },
      {
        h: "Für wen passt NovaDash besser?",
        p: [
          "NovaDash passt besser, wenn Ihr Engpass der Versand ist, Sie ein überschaubares Programm ohne lange Einarbeitung suchen und Ihre Kosten nicht mit jeder Bestellung steigen sollen.",
        ],
        list: [
          "Sie verkaufen auf eBay und im eigenen Shop mit WooCommerce.",
          "Sie fangen mit dem Online-Verkauf an oder arbeiten bisher mit Excel-Listen und wollen nur das, was es von der Bestellung bis zum Label braucht.",
          "Sie wollen einen Preis, der mit wachsender Bestellzahl nicht steigt.",
          "Sie wollen [Etiketten in Serie](/versandetiketten-drucken) erzeugen und direkt am Etikettendrucker drucken.",
          "Sie wollen den Käufern Ihres Shops ein [Retourenportal](/retourenportal) anbieten.",
          "Sie legen Wert auf Server in der EU, verschlüsselt gespeicherte Käuferdaten und deren Löschung 30 Tage nach der Zustellung.",
        ],
      },
      {
        h: "Wie teste ich NovaDash neben Billbee?",
        p: [
          "Sie können beide Programme nebeneinander testen: NovaDash liest Ihre Bestellungen direkt aus eBay und Ihrem Shop, an Billbee ändert sich dadurch nichts. Die 14 Tage Testzeit reichen, um einen Versandtag vollständig in NovaDash abzuwickeln.",
          "Erzeugen Sie Etiketten in dieser Zeit je Bestellung nur in einem der beiden Programme, damit kein Paket zwei Etiketten bekommt.",
        ],
      },
    ],
    sources: {
      title: "Quellen",
      items: [
        { label: `Billbee, Preise und Preisrechner, abgerufen am ${STAND}`, url: "https://www.billbee.io/preis" },
        { label: `Billbee, Funktionen, abgerufen am ${STAND}`, url: "https://www.billbee.io/funktionen" },
        { label: `Billbee, Schnittstellen, abgerufen am ${STAND}`, url: "https://www.billbee.io/schnittstellen" },
      ],
      note: "Billbee ist eine Marke ihres Inhabers; NovaDash steht in keiner Verbindung zu Billbee. Alle Angaben zu Billbee stammen von den genannten Seiten und gelten zum genannten Datum. Stimmt etwas nicht mehr? Schreiben Sie an info@novadash.eu, wir berichtigen es.",
    },
    relatedTitle: "Weiterlesen",
    related: [LINK.pricing, LINK.labels, LINK.features],
    cta: CTA,
  },
};
