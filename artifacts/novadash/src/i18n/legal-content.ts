// Legal documents (privacy policy, terms, data processing agreement). A body
// item is either a paragraph (string) or a bullet list (string[]). The tokens
// "{imprint}", "{privacy}", "{terms}" and "{avv}" render as links to the
// matching page (labels at the bottom of this file).
//
// Facts (storage location, encryption, deletion periods, recipients, transfer
// safeguards) follow the app's own privacy page (client/src/pages/privacy.tsx
// in josgelt/nova), the sub-processor list and the processing record, as
// checked on 2026-12-02. The public privacy policy names recipients only as
// categories; the sub-processors are named in the AVV annex only. The
// operator's name appears only in the imprint. Exception: the ad platforms in
// "Werbeanzeigen und Erfolgsmessung" are named, because a consent and a joint
// controllership (Art. 26 GDPR) require naming them (2026-12-06; facts in
// josgelt/nova shared/ad-attribution.ts, sources re-checked 2026-12-06).

export type LegalSection = { title: string; body: (string | string[])[] };
export type LegalDoc = { updated: string; intro?: string; sections: LegalSection[] };

const privacyDe: LegalDoc = {
  updated: "21. Dezember 2026",
  intro:
    "Diese Datenschutzerklärung beschreibt, welche personenbezogenen Daten beim Besuch dieser Website und bei der Nutzung von NovaDash verarbeitet werden und wie sie erhoben, verwendet, gespeichert, geschützt, weitergegeben und gelöscht werden.",
  sections: [
    {
      title: "Verantwortlicher und Rollen",
      body: [
        "Verantwortlich für diese Website und für die Konten der Händler ist der im {imprint} genannte Betreiber, erreichbar unter info@novadash.eu.",
        "NovaDash ist eine Software für Bestellabwicklung und Versand. Die Bestell-, Versand- und Retourendaten der Käufer, die ein Händler über NovaDash bearbeitet, verarbeitet der Betreiber im Auftrag dieses Händlers (Auftragsverarbeitung nach Art. 28 DSGVO, geregelt im {avv}). Verantwortlich für diese Daten ist der Händler, bei dem der Käufer bestellt hat.",
      ],
    },
    {
      title: "Besuch dieser Website",
      body: [
        "Beim Aufruf verarbeitet der Server IP-Adresse, Zeitpunkt, aufgerufene Seite, verweisende Seite und Browser-Kennung, um die Website sicher und stabil bereitzustellen und Angriffe zu erkennen (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Empfänger sind unser Hosting-Dienstleister mit Servern in der EU und ein Dienstleister für Verfügbarkeitsüberwachung und Protokollauswertung in der EU. Die aufgerufene Seite wird ohne den Teil der Adresse nach dem „?“ protokolliert, damit Klick-Kennungen und Kampagnen-Angaben nicht in die Protokolle gelangen. Die Server-Protokolle werden spätestens nach 400 Tagen gelöscht.",
        "Diese Website setzt keine Cookies und bindet keine Analyse- oder Werbedienste ein, auch keinen Code einer Werbeplattform. Wählen Sie Sprache oder Design, speichert Ihr Browser diese Auswahl lokal; sie wird nicht an uns übertragen.",
        "Beim Öffnen der Seite „Status“ wird Ihre IP-Adresse an den Anbieter der dort eingebundenen Verfügbarkeitsanzeige übermittelt (Art. 6 Abs. 1 lit. f DSGVO).",
        "Ohne die Server-Daten kann die Website nicht angezeigt werden.",
      ],
    },
    {
      title: "Kontaktformular, Early-Access-Anfrage und E-Mail",
      body: [
        "Wenn Sie uns über ein Formular oder per E-Mail schreiben, verarbeiten wir Ihre Angaben (Name, E-Mail-Adresse, Unternehmen, bei der Early-Access-Anfrage die genutzten Marktplätze, Ihre Nachricht), um Ihre Anfrage zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO, wenn es um einen möglichen Vertrag geht, sonst Art. 6 Abs. 1 lit. f DSGVO).",
        "Formularangaben werden nicht in der Anwendung gespeichert, sondern als E-Mail an unser Postfach weitergeleitet. Empfänger ist unser E-Mail-Dienstleister mit Servern in Österreich. Kommen von einer Adresse ungewöhnlich viele Anfragen, wird die IP-Adresse zur Abwehr von Missbrauch protokolliert (Art. 6 Abs. 1 lit. f DSGVO).",
        "Wir löschen die Angaben, sobald sie für die Bearbeitung nicht mehr benötigt werden und keine gesetzliche Aufbewahrungspflicht besteht.",
      ],
    },
    {
      title: "Konten der Händler",
      body: [
        "Für die Nutzung von NovaDash verarbeiten wir als Verantwortlicher die Kontodaten der Händler und ihrer Mitarbeiter: Benutzername, E-Mail-Adresse, Passwort (nur als nicht umkehrbarer Hashwert), Zwei-Faktor-Geheimnis (verschlüsselt), Firmendaten für Etiketten und Rechnungen, die Verbindungen zu Marktplätzen und Versanddiensten (Zugangsdaten verschlüsselt) sowie technische Protokolle (Zeitpunkt, aufgerufene Funktion, IP-Adresse).",
        "Rechtsgrundlage ist der Vertrag über die Nutzung von NovaDash (Art. 6 Abs. 1 lit. b DSGVO). Sicherheitsprotokolle und die Sicherheitsprüfung bei Registrierung und Anmeldung beruhen auf unserem berechtigten Interesse am Schutz der Konten (Art. 6 Abs. 1 lit. f DSGVO). Ohne diese Daten ist die Nutzung nicht möglich.",
        "Empfänger sind unser Hosting-Dienstleister (Finnland, EU), unser E-Mail-Dienstleister (Österreich), Dienstleister für Betriebsprotokolle und Fehlererkennung mit Datenhaltung in der EU (Namen, Anschriften, E-Mail-Adressen und Passwörter werden vorher unkenntlich gemacht) sowie ein Dienstleister, der Registrierung und Anmeldung vor automatisierten Zugriffen schützt (USA). Dieser erhält technische Verbindungsdaten wie IP-Adresse und Browser-Kennung, nicht aber Ihre Formulareingaben; die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework und der EU-Standardvertragsklauseln.",
        "Für ein kostenpflichtiges Abo wickelt ein Zahlungsdienstleister mit Sitz in Irland und den USA Bezahlung, Rechnung und Umsatzsteuer ab (Art. 6 Abs. 1 lit. b DSGVO). Er erhält von uns die Kennung Ihres Kontos und eine E-Mail-Adresse; Name, Anschrift und Zahlungsdaten geben Sie direkt bei ihm ein, wir erhalten sie nicht. Bestell- und Käuferdaten erhält er nicht. Für Betrugsabwehr, eigene gesetzliche Pflichten und die Abwicklung als Händler des Bezahlvorgangs ist er selbst verantwortlich. Die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework und der EU-Standardvertragsklauseln.",
        "Wird ein Konto aufgelöst, werden seine Daten innerhalb von 30 Tagen gelöscht, soweit keine gesetzliche Aufbewahrungspflicht besteht. Technische Protokolle werden spätestens nach 12 Monaten gelöscht.",
      ],
    },
    {
      title: "Werbeanzeigen und Erfolgsmessung",
      body: [
        "Wir schalten Anzeigen bei Google, Microsoft (Bing) und Meta (Facebook, Instagram). Klicken Sie auf eine solche Anzeige, hängt der Anbieter eine Klick-Kennung an die Adresse dieser Website (gclid, gbraid oder wbraid bei Google, msclkid bei Microsoft, fbclid bei Meta), oft zusammen mit Kampagnen-Angaben (utm_source, utm_medium, utm_campaign und ähnliche). Diese Website speichert beides nicht, weder in Cookies noch im Speicher Ihres Browsers, und wertet es nicht aus. Sie gibt es nur in der Adresse des Links zur Registrierung an die Anwendung unter app.novadash.eu weiter; alle anderen Angaben aus der Adresse gehen nicht mit.",
        "Zweck: Bei der Registrierung fragen wir mit einem nicht vorangekreuzten Kästchen, ob wir speichern dürfen, über welche Anzeige Sie gekommen sind, und dies dem jeweiligen Anbieter zur Erfolgsmessung übermitteln dürfen. Nur wenn Sie es ankreuzen, speichern wir die Klick-Kennung zusammen mit dem Zeitpunkt Ihrer Einwilligung, der Fassung des Einwilligungstextes und dem Anbieter, und teilen dem Anbieter mit, dass über diese Anzeige eine Registrierung zustande gekommen ist (Klick-Kennung, Zeitpunkt, Art des Ereignisses). Name, E-Mail-Adresse und Firmendaten übermitteln wir dabei nicht. So erfahren wir, welche Anzeigen zu Registrierungen führen, und der Anbieter kann die Ausspielung danach ausrichten. Kreuzen Sie nicht an, wird die Klick-Kennung verworfen.",
        "Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 165 Abs. 3 Telekommunikationsgesetz 2021). Sie ist freiwillig; Registrierung und Nutzung von NovaDash funktionieren ohne sie genauso.",
        "Widerruf: Sie können die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, in NovaDash unter Einstellungen → Account („Einwilligung widerrufen“) oder per E-Mail an info@novadash.eu. Eine noch nicht übermittelte Klick-Kennung löschen wir dann sofort. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt unberührt (Art. 7 Abs. 3 DSGVO).",
        "Empfänger, je nachdem, über welche Anzeige Sie gekommen sind:",
        [
          "Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland (Google Ads)",
          "Microsoft Ireland Operations Limited, One Microsoft Place, South County Business Park, Leopardstown, Dublin 18, Irland (Microsoft Advertising)",
          "Meta Platforms Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland (Werbung auf Facebook und Instagram)",
        ],
        "Google und Microsoft verarbeiten die übermittelten Daten in eigener Verantwortung nach ihren Datenschutzerklärungen. Für die Erhebung der Daten und ihre Übermittlung an Meta sind wir mit Meta Platforms Ireland Limited gemeinsam verantwortlich (Art. 26 DSGVO); das Wesentliche der Vereinbarung steht im Nachtrag für Verantwortliche von Meta (www.facebook.com/legal/controller_addendum). Für die weitere Verarbeitung nach der Übermittlung ist Meta allein verantwortlich. Ihre Rechte können Sie bei uns und bei jedem der Verantwortlichen geltend machen (Art. 26 Abs. 3 DSGVO).",
        "Übermittlung in die USA: Die Anbieter gehören zu Konzernen mit Sitz in den USA (Google LLC, Microsoft Corporation, Meta Platforms, Inc.); die Daten können dorthin übermittelt werden. Grundlage ist der Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework vom 10. Juli 2023 (Art. 45 DSGVO); alle drei Unternehmen sind danach zertifiziert.",
        "Speicherdauer: Die Klick-Kennung löschen wir unmittelbar nach der Übermittlung an den Anbieter, spätestens nach 90 Tagen, auch wenn keine Übermittlung stattgefunden hat, und in jedem Fall mit Ihrem Konto. Wie lange der Anbieter die Daten aufbewahrt, richtet sich nach seiner Datenschutzerklärung.",
        "Unabhängig vom Kästchen zählen wir die Kampagnen-Angaben (Quelle, Medium, Kampagne) nur als Summe der Registrierungen je Tag, ohne Bezug zu einem Konto oder einer Person (berechtigtes Interesse an der Auswertung unserer Werbung, Art. 6 Abs. 1 lit. f DSGVO).",
      ],
    },
    {
      title: "Käuferdaten: Herkunft",
      body: [
        "Dieser und die folgenden Abschnitte beschreiben, wie NovaDash im Auftrag der Händler mit den Daten ihrer Käufer umgeht. Datenquellen sind die Marktplätze und Shopsysteme, die ein Händler verbindet: Amazon, eBay, Etsy, Shopify, Shopware, WooCommerce und Ecwid.",
        "Bestelldaten erhält NovaDash ausschließlich über die Schnittstellen (APIs), die die Marktplätze und Shops dafür bereitstellen, und nur von Marktplätzen und Shops, die der Händler selbst verbunden hat: bei Amazon über die Verkäufer-Schnittstelle von Amazon (SP-API) mit Freigabe durch den Händler über Login with Amazon, bei den übrigen Marktplätzen und Shopsystemen über deren Schnittstellen mit Freigabe durch den Händler. NovaDash erhält nur Daten, für die der Händler die Berechtigung erteilt hat, und verarbeitet sie nur nach seinen Weisungen ({avv}). Welche Angaben ein Marktplatz übermittelt, bestimmt er selbst.",
        "Verbindet ein Händler zum Beispiel einen Shopify-Shop, erhält NovaDash von Shopify die zur Versandabwicklung nötigen Bestelldaten (Name, Lieferanschrift, Telefonnummer und E-Mail-Adresse des Empfängers, bestellte Artikel). NovaDash meldet an Shopify den Versand mit Sendungsnummer, den Stand von Rücksendungen und, wenn der Händler den Bestandsabgleich nutzt, die verfügbaren Mengen zurück.",
      ],
    },
    {
      title: "Käuferdaten: Arten, Zwecke und Rechtsgrundlage",
      body: [
        "Verarbeitet werden:",
        [
          "Bestelldaten: Name, Lieferanschrift, E-Mail-Adresse und Telefonnummer, soweit der Marktplatz sie übermittelt, bestellte Artikel, Mengen, Preise und Bestellnummern",
          "Versanddaten: Sendungsnummern, Versanddienst, Paketstatus, Versand- und Retourenlabels",
          "Retourendaten: Rücksendegrund, Status und Erstattungsbeträge",
          "Rechnungen und Zollerklärungen, die NovaDash im Namen des Händlers erstellt, sofern der Händler diese Funktionen nutzt",
          "Angaben aus dem Rechnungsportal des Händlers: Bestellnummer und Nachname zum Auffinden der Rechnung, auf Wunsch des Käufers Firma, Rechnungsanschrift, UID-Nummer und eine Nachricht an den Händler",
        ],
        "NovaDash verwendet diese Daten ausschließlich, um für den jeweiligen Händler Bestellungen abzuwickeln:",
        [
          "Bestellungen anzeigen und bearbeiten",
          "Versand- und Retourenlabels über die vom Händler verbundenen Versanddienste erstellen",
          "Sendungsnummer und Versanddienst als Versandbestätigung an den Marktplatz melden und Sendungen verfolgen",
          "Retouren und Erstattungen erfassen, auf Wunsch über das Retourenportal des Händlers",
          "Bestellungen an ein Fulfillment-Lager übergeben, sofern der Händler das nutzt",
          "Rechnungen und Zollerklärungen im Namen des Händlers erstellen und gesetzliche Pflichten erfüllen",
          "Rechnungen über das Rechnungsportal des Händlers bereitstellen und Änderungswünsche der Käufer an den Händler weitergeben",
        ],
        "Die Daten werden nicht verkauft, nicht für Werbung oder Profilbildung genutzt und weder mit Daten anderer Händler zusammengeführt noch händlerübergreifend ausgewertet. E-Mails an Käufer verschickt NovaDash nur für die Abwicklung, etwa das Retourenlabel aus dem Retourenportal oder, bei Bestellungen aus dem eigenen Shop des Händlers, den Link zur Rechnung. Bewertungsanfragen bei Amazon laufen ausschließlich über die Funktion, die Amazon dafür anbietet: Amazon verschickt sie selbst, NovaDash verwendet dafür keine Kontaktdaten der Käufer.",
        "Rechtsgrundlage ist der Auftrag des Händlers (Art. 28 DSGVO). Der Händler selbst stützt sich in der Regel auf die Erfüllung des Kaufvertrags (Art. 6 Abs. 1 lit. b DSGVO) und bei Rechnungen auf seine gesetzlichen Pflichten (Art. 6 Abs. 1 lit. c DSGVO).",
      ],
    },
    {
      title: "Käuferdaten: Speicherort und Schutz",
      body: [
        [
          "Anwendung und Datenbank laufen auf Servern in einem Rechenzentrum in Helsinki, Finnland (EU).",
          "Name, Straße, E-Mail-Adresse und Telefonnummer der Käufer werden mit AES-256-GCM verschlüsselt gespeichert, ebenso die Zugangsdaten der Händler zu Marktplätzen und Versanddiensten.",
          "Alle Verbindungen sind mit TLS 1.2 oder 1.3 verschlüsselt, auch zwischen Anwendung und Datenbank.",
          "Die Anmeldung erfordert für alle Konten einen zweiten Faktor (Zwei-Faktor-Anmeldung).",
          "Jeder Händler sieht nur seine eigenen Daten; innerhalb eines Händlerkontos gibt es Rollen mit abgestuften Rechten.",
          "Jeder Zugriff auf Käuferdaten wird protokolliert. In Betriebsprotokollen werden Namen, Anschriften, E-Mail-Adressen und Passwörter vor dem Schreiben unkenntlich gemacht.",
          "Datensicherungen werden täglich erstellt, verschlüsselt auf einem getrennten Speicher in der EU abgelegt und nach 14 Tagen gelöscht.",
        ],
      ],
    },
    {
      title: "Käuferdaten: Löschung",
      body: [
        [
          "Name, Anschrift und Kontaktdaten der Käufer werden 30 Tage nach der Zustellung automatisch gelöscht (ohne Zustellmeldung 30 Tage nach dem letzten Versand bzw. dem Kauf), Versandlabels ebenso.",
          "Trennt ein Händler die Verbindung zu einem Marktplatz oder endet der Vertrag, werden die betroffenen Käuferdaten spätestens nach 30 Tagen gelöscht.",
          "Aus den Datensicherungen verschwinden gelöschte Daten mit deren Ablauf nach 14 Tagen.",
          "Rechnungen, die NovaDash im Namen eines Händlers erstellt hat, bleiben so lange gespeichert, wie der Händler sie gesetzlich aufbewahren muss (Österreich 7, Deutschland 8, sonst 10 Jahre ab Ende des Ausstellungsjahres), und werden danach gelöscht.",
          "Auf Verlangen des Händlers oder des Marktplatzes werden Daten vorzeitig gelöscht. Löschaufforderungen, die Shopify im Auftrag von Kunden oder Händlern übermittelt, setzt NovaDash innerhalb von 30 Tagen um.",
        ],
      ],
    },
    {
      title: "Rechnungsportal für Käufer",
      body: [
        "Händler, die Rechnungen mit NovaDash erstellen, können sie ihren Käufern über ein Rechnungsportal bereitstellen (invoices.novadash.eu). Verantwortlich ist auch hier der Händler; NovaDash betreibt das Portal in seinem Auftrag.",
        [
          "Zugang über einen persönlichen Link, den der Händler erzeugt und jederzeit sperren kann. Der Schlüssel im Link wird nur als nicht umkehrbarer Prüfwert gespeichert; im Browser bleibt er nur für die Dauer des geöffneten Tabs. Per E-Mail verschickt NovaDash den Link nur bei Bestellungen aus dem eigenen Shop des Händlers, nie an Käufer auf Marktplätzen wie Amazon oder eBay.",
          "Ohne Link finden Käufer ihre Rechnung mit Bestellnummer und Nachnamen. Die Eingaben werden mit einem nicht umkehrbaren Prüfwert an der Rechnung verglichen und nicht gespeichert. Vor der Suche steht eine Sicherheitsprüfung gegen automatisierte Abrufe; dafür wertet ein Dienstleister technische Verbindungs- und Browserdaten aus, darunter die IP-Adresse (siehe „Käuferdaten: Empfänger“).",
          "Zum Schutz vor dem Durchprobieren zählt NovaDash die Abrufversuche je IP-Adresse, Bestellung und Händler. Gespeichert wird dafür nur ein nicht umkehrbarer Prüfwert, nie die IP-Adresse, die Bestellnummer oder der Name selbst; die Zähler werden nach spätestens zwei Tagen gelöscht.",
          "Abrufe einer Rechnung werden mit Zeitpunkt und Zugangsweg (Link oder Suche) vermerkt, ohne IP-Adresse. Der Vermerk wird mit der Rechnung gelöscht.",
          "Bittet ein Käufer über seinen persönlichen Link um andere Rechnungsdaten (Firma, Rechnungsanschrift, UID-Nummer, Nachricht), werden die Angaben verschlüsselt gespeichert und dem Händler zur Entscheidung angezeigt. Sie werden 30 Tage nach seiner Entscheidung gelöscht, ein nie entschiedener Wunsch 90 Tage nach dem Eingang; eine daraufhin neu ausgestellte Rechnung wird wie jede Rechnung aufbewahrt.",
          "NovaDash setzt im Portal nur ein technisch notwendiges Cookie zum Schutz der Formulare, keine Analyse- oder Werbe-Cookies.",
        ],
      ],
    },
    {
      title: "Käuferdaten: Empfänger",
      body: [
        "Käuferdaten werden nicht verkauft. Sie gehen nur an Empfänger, die für die Abwicklung nötig sind:",
        [
          "Hosting-Dienstleister (Finnland, EU): Server, Datenbank und Datensicherungen",
          "Versanddienstleister und Versandplattformen, die der Händler verbindet (Deutschland, Niederlande; EU): Empfängerdaten für das Etikett",
          "Fulfillment-Lager (Deutschland, EU), nur wenn der Händler das Fulfillment nutzt: Name, Anschrift und bestellte Artikel",
          "E-Mail-Dienstleister (Österreich, EU): E-Mails der Anwendung, etwa Retourenlabels an Käufer",
          "Dienst zur Sendungsverfolgung (Server in den USA): nur Sendungsnummer, Versanddienst und eine interne Bezugsnummer, keine Namen oder Anschriften",
          "Dienstleister für die Sicherheitsprüfung im Rechnungsportal (USA), nur bei der Suche ohne Link: technische Verbindungs- und Browserdaten der Besucher, darunter die IP-Adresse, keine Bestell- oder Rechnungsdaten",
          "Dienstleister für Betriebsprotokolle und Fehlererkennung (Datenhaltung in der EU): ohne Namen, Anschriften und Kontaktdaten der Käufer",
          "Messenger-Dienst, nur wenn der Händler Lagerbenachrichtigungen einschaltet: Artikelnummern, Bestände und bei Fehlern die Bestellnummer und die Fehlermeldung des Lagers",
        ],
        "Marktplätze und Shopsysteme sind keine Empfänger im Auftrag von NovaDash: Sie sind die Herkunft der Daten und erhalten Versandbestätigungen (Sendungsnummer, Versanddienst), den Stand von Rücksendungen und Bestandsmengen in eigener Verantwortung; dafür gelten ihre eigenen Datenschutzerklärungen.",
      ],
    },
    {
      title: "Übermittlung außerhalb der EU",
      body: [
        "Sendungsnummern gehen an einen Dienst zur Sendungsverfolgung, der sie auf Servern in den USA verarbeitet. Grundlage sind die Standardvertragsklauseln der EU-Kommission (Art. 46 Abs. 2 lit. c DSGVO); Namen oder Anschriften gehen dabei nicht mit.",
        "Schaltet ein Händler Lagerbenachrichtigungen per Messenger ein, speichert der Messenger-Dienst die Daten von Nutzern aus dem EWR in Rechenzentren in den Niederlanden; das Unternehmen hat seinen Sitz außerhalb der EU.",
        "Der Dienstleister für die Sicherheitsprüfung im Rechnungsportal verarbeitet die Verbindungsdaten der Besucher auch in den USA; Grundlage sind das EU-US Data Privacy Framework und die EU-Standardvertragsklauseln.",
        "Für Händlerkonten erhalten der Dienstleister für die Sicherheitsprüfung bei Registrierung und Anmeldung und der Zahlungsdienstleister Daten auch in den USA (Abschnitt „Konten der Händler“); Grundlage sind das EU-US Data Privacy Framework und die EU-Standardvertragsklauseln. Mit Ihrer Einwilligung bei der Registrierung können auch die Anbieter von Werbeanzeigen Daten in den USA verarbeiten (Abschnitt „Werbeanzeigen und Erfolgsmessung“). Alle übrigen Empfänger verarbeiten die Daten in der EU.",
      ],
    },
    {
      title: "Anfragen von Käufern",
      body: [
        "Käufer wenden sich mit Fragen zu ihren Daten am besten direkt an den Händler, bei dem sie bestellt haben, denn er ist dafür verantwortlich. Erreicht uns eine solche Anfrage, leiten wir sie unverzüglich an den Händler weiter.",
        "Händler unterstützen wir bei Auskunft, Berichtigung, Löschung und Einschränkung: Auf ihre Weisung stellen wir die zu einem Käufer gespeicherten Daten zusammen, berichtigen oder löschen sie, und zwar so rechtzeitig, dass die gesetzliche Frist eingehalten werden kann. Anfragen dazu an info@novadash.eu.",
      ],
    },
    {
      title: "Ihre Rechte",
      body: [
        "Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21). Eine Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3). Wenden Sie sich dazu an info@novadash.eu.",
        "Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, in Österreich bei der Datenschutzbehörde, Barichgasse 40–42, 1030 Wien (www.dsb.gv.at).",
        "Eine automatisierte Entscheidungsfindung einschließlich Profiling findet nicht statt.",
      ],
    },
    {
      title: "Änderungen",
      body: [
        "Diese Datenschutzerklärung wird angepasst, wenn sich NovaDash, ein Empfänger oder eine Frist ändert. Es gilt die hier veröffentlichte Fassung.",
      ],
    },
  ],
};

const privacyEn: LegalDoc = {
  updated: "21 December 2026",
  intro:
    "This privacy policy describes which personal data is processed when you visit this website and when NovaDash is used, and how it is collected, used, stored, protected, shared and deleted.",
  sections: [
    {
      title: "Controller and roles",
      body: [
        "The controller for this website and for merchant accounts is the operator named in the {imprint}, reachable at info@novadash.eu.",
        "NovaDash is software for order processing and shipping. The buyers’ order, shipping and returns data that a merchant handles in NovaDash is processed by the operator on behalf of that merchant (processing on behalf pursuant to Art. 28 GDPR, governed by the {avv}). The controller for this data is the merchant the buyer ordered from.",
      ],
    },
    {
      title: "Visiting this website",
      body: [
        "When you visit, the server processes IP address, time, requested page, referring page and browser identifier to provide the website securely and reliably and to detect attacks (legitimate interest, Art. 6(1)(f) GDPR). Recipients are our hosting provider with servers in the EU and a provider for availability monitoring and log analysis in the EU. The requested page is logged without the part of the address after the “?”, so click identifiers and campaign tags do not end up in the logs. Server logs are deleted after 400 days at the latest.",
        "This website sets no cookies and embeds no analytics or advertising services, nor any code of an advertising platform. If you choose a language or design, your browser stores that choice locally; it is not sent to us.",
        "When you open the “Status” page, your IP address is transmitted to the provider of the embedded availability display (Art. 6(1)(f) GDPR).",
        "Without the server data the website cannot be displayed.",
      ],
    },
    {
      title: "Contact form, early-access request and email",
      body: [
        "When you write to us through a form or by email, we process your details (name, email address, company, for an early-access request the marketplaces you use, your message) to handle your request (Art. 6(1)(b) GDPR where it concerns a possible contract, otherwise Art. 6(1)(f) GDPR).",
        "Form entries are not stored in the application but forwarded as an email to our mailbox. The recipient is our email provider with servers in Austria. If unusually many requests come from one address, the IP address is logged to prevent abuse (Art. 6(1)(f) GDPR).",
        "We delete the details once they are no longer needed for handling the request and no statutory retention obligation applies.",
      ],
    },
    {
      title: "Merchant accounts",
      body: [
        "To provide NovaDash we process, as controller, the account data of merchants and their staff: user name, email address, password (only as a non-reversible hash), two-factor secret (encrypted), company details for labels and invoices, the connections to marketplaces and carriers (credentials encrypted) and technical logs (time, function used, IP address).",
        "The legal basis is the contract for the use of NovaDash (Art. 6(1)(b) GDPR). Security logs and the security check at registration and sign-in are based on our legitimate interest in protecting the accounts (Art. 6(1)(f) GDPR). Without this data the platform cannot be used.",
        "Recipients are our hosting provider (Finland, EU), our email provider (Austria), providers for operational logs and error monitoring with data storage in the EU (names, addresses, email addresses and passwords are masked beforehand) and a provider that protects registration and sign-in against automated access (USA). The latter receives technical connection data such as IP address and browser identifier, but not your form entries; transfers to the USA are based on the EU-U.S. Data Privacy Framework and the EU Standard Contractual Clauses.",
        "For a paid subscription, a payment service provider based in Ireland and the USA handles payment, invoicing and VAT (Art. 6(1)(b) GDPR). We give it your account identifier and an email address; you enter your name, address and payment details directly with the provider, and we do not receive them. It receives no order or buyer data. The provider is itself responsible for fraud prevention, its own legal obligations and handling the transaction as merchant of record. Transfers to the USA are based on the EU-U.S. Data Privacy Framework and the EU Standard Contractual Clauses.",
        "When an account is closed, its data is deleted within 30 days unless a statutory retention obligation applies. Technical logs are deleted after 12 months at the latest.",
      ],
    },
    {
      title: "Advertising and conversion measurement",
      body: [
        "We run ads with Google, Microsoft (Bing) and Meta (Facebook, Instagram). If you click such an ad, the provider appends a click identifier to the address of this website (gclid, gbraid or wbraid for Google, msclkid for Microsoft, fbclid for Meta), often together with campaign tags (utm_source, utm_medium, utm_campaign and similar). This website stores neither, not in cookies and not in your browser’s storage, and does not evaluate them. It only passes them on in the address of the registration link to the application at app.novadash.eu; no other part of the address is passed on.",
        "Purpose: at registration we ask, with a checkbox that is not pre-ticked, whether we may store which ad you came from and send this to the respective provider to measure the ad’s success. Only if you tick it do we store the click identifier together with the time of your consent, the version of the consent text and the provider, and tell the provider that a registration came about through this ad (click identifier, time, type of event). We do not send your name, email address or company details. This tells us which ads lead to registrations, and the provider can target its ads accordingly. If you do not tick the box, the click identifier is discarded.",
        "The legal basis is your consent (Art. 6(1)(a) GDPR and § 165(3) of the Austrian Telecommunications Act 2021). Consent is voluntary; registration and use of NovaDash work just the same without it.",
        "Withdrawal: you can withdraw your consent at any time with effect for the future, in NovaDash under Settings → Account (“Einwilligung widerrufen”) or by email to info@novadash.eu. We then delete a click identifier that has not yet been sent immediately. Withdrawal does not affect the lawfulness of processing before it (Art. 7(3) GDPR).",
        "Recipients, depending on the ad you came from:",
        [
          "Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland (Google Ads)",
          "Microsoft Ireland Operations Limited, One Microsoft Place, South County Business Park, Leopardstown, Dublin 18, Ireland (Microsoft Advertising)",
          "Meta Platforms Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Ireland (advertising on Facebook and Instagram)",
        ],
        "Google and Microsoft process the data they receive under their own responsibility and their own privacy policies. For collecting the data and transmitting it to Meta, we and Meta Platforms Ireland Limited are joint controllers (Art. 26 GDPR); the essence of the arrangement is set out in Meta’s Controller Addendum (www.facebook.com/legal/controller_addendum). Meta alone is responsible for further processing after the transmission. You can exercise your rights with us and with each of the controllers (Art. 26(3) GDPR).",
        "Transfers to the USA: the providers belong to groups based in the USA (Google LLC, Microsoft Corporation, Meta Platforms, Inc.); the data may be transferred there. The basis is the European Commission’s adequacy decision on the EU-U.S. Data Privacy Framework of 10 July 2023 (Art. 45 GDPR); all three companies are certified under it.",
        "Retention: we delete the click identifier immediately after sending it to the provider, after 90 days at the latest even if it was never sent, and in any case together with your account. How long the provider keeps the data is set out in its privacy policy.",
        "Regardless of the checkbox, we count the campaign tags (source, medium, campaign) only as the total number of registrations per day, without any link to an account or a person (legitimate interest in evaluating our advertising, Art. 6(1)(f) GDPR).",
      ],
    },
    {
      title: "Buyer data: origin",
      body: [
        "This and the following sections describe how NovaDash handles the data of merchants’ buyers on the merchants’ behalf. The data sources are the marketplaces and shop systems a merchant connects: Amazon, eBay, Etsy, Shopify, Shopware, WooCommerce and Ecwid.",
        "NovaDash receives order data exclusively through the interfaces (APIs) that marketplaces and shops provide for this, and only from marketplaces and shops the merchant has connected itself: for Amazon through Amazon’s seller interface (SP-API) with the merchant’s authorisation via Login with Amazon, for the other marketplaces and shop systems through their interfaces with the merchant’s authorisation. NovaDash only receives data the merchant has granted access to and processes it only on the merchant’s instructions ({avv}). Each marketplace decides itself which details it provides.",
        "If a merchant connects a Shopify store, for example, NovaDash receives from Shopify the order data needed for shipping (recipient’s name, delivery address, phone number and email address, ordered items). NovaDash reports the shipment with tracking number, the status of returns and, if the merchant uses stock sync, the available quantities back to Shopify.",
      ],
    },
    {
      title: "Buyer data: categories, purposes and legal basis",
      body: [
        "The following is processed:",
        [
          "Order data: name, delivery address, email address and phone number where the marketplace provides them, ordered items, quantities, prices and order numbers",
          "Shipping data: tracking numbers, carrier, parcel status, shipping and return labels",
          "Returns data: return reason, status and refund amounts",
          "Invoices and customs declarations that NovaDash creates in the merchant’s name, if the merchant uses these features",
          "Details from the merchant’s invoice portal: order number and last name to find the invoice and, if the buyer asks for it, company, billing address, VAT ID and a message to the merchant",
        ],
        "NovaDash uses this data exclusively to process orders for the respective merchant:",
        [
          "Showing and handling orders",
          "Creating shipping and return labels through the carriers the merchant has connected",
          "Reporting the tracking number and carrier to the marketplace as shipment confirmation and tracking shipments",
          "Recording returns and refunds, optionally through the merchant’s returns portal",
          "Handing orders to a fulfilment warehouse if the merchant uses one",
          "Creating invoices and customs declarations in the merchant’s name and meeting legal obligations",
          "Providing invoices through the merchant’s invoice portal and passing buyers’ change requests on to the merchant",
        ],
        "The data is not sold, not used for advertising or profiling, and neither combined with other merchants’ data nor analysed across merchants. NovaDash only emails buyers for order handling, for example the return label from the returns portal or, for orders from the merchant’s own shop, the link to the invoice. Review requests on Amazon run exclusively through the function Amazon provides for this: Amazon sends them itself, and NovaDash uses no buyer contact details for them.",
        "The legal basis is the merchant’s instruction (Art. 28 GDPR). The merchant usually relies on the performance of the sales contract (Art. 6(1)(b) GDPR) and, for invoices, on its legal obligations (Art. 6(1)(c) GDPR).",
      ],
    },
    {
      title: "Buyer data: storage location and protection",
      body: [
        [
          "The application and database run on servers in a data centre in Helsinki, Finland (EU).",
          "Buyers’ name, street, email address and phone number are stored encrypted with AES-256-GCM, as are merchants’ credentials for marketplaces and carriers.",
          "All connections are encrypted with TLS 1.2 or 1.3, including between application and database.",
          "Sign-in requires a second factor for all accounts (two-factor authentication).",
          "Each merchant sees only its own data; within a merchant account there are roles with graded permissions.",
          "Every access to buyer data is logged. Names, addresses, email addresses and passwords are masked in operational logs before they are written.",
          "Backups are made daily, stored encrypted on separate storage in the EU and deleted after 14 days.",
        ],
      ],
    },
    {
      title: "Buyer data: deletion",
      body: [
        [
          "Buyers’ name, address and contact details are deleted automatically 30 days after delivery (without a delivery event, 30 days after the last shipment or the purchase), and so are shipping labels.",
          "If a merchant disconnects a marketplace or the contract ends, the affected buyer data is deleted within 30 days at the latest.",
          "Deleted data disappears from backups when they expire after 14 days.",
          "Invoices that NovaDash created in a merchant’s name are kept for as long as the merchant is legally required to keep them (Austria 7, Germany 8, otherwise 10 years from the end of the year of issue) and are deleted afterwards.",
          "Data is deleted earlier at the request of the merchant or the marketplace. Deletion requests that Shopify sends on behalf of customers or merchants are carried out by NovaDash within 30 days.",
        ],
      ],
    },
    {
      title: "Invoice portal for buyers",
      body: [
        "Merchants who create invoices with NovaDash can provide them to their buyers through an invoice portal (invoices.novadash.eu). Here, too, the merchant is the controller; NovaDash runs the portal on the merchant’s behalf.",
        [
          "Access through a personal link that the merchant creates and can revoke at any time. The key in the link is stored only as an irreversible check value; in the browser it is kept only while the tab is open. NovaDash emails the link only for orders from the merchant’s own shop, never to buyers on marketplaces such as Amazon or eBay.",
          "Without a link, buyers find their invoice with order number and last name. The input is compared with an irreversible check value stored with the invoice and is not stored. The search is preceded by a security check against automated requests, for which a provider evaluates technical connection and browser data, including the IP address (see “Buyer data: recipients”).",
          "To prevent guessing, NovaDash counts requests per IP address, order and merchant. Only an irreversible check value is stored for this, never the IP address, the order number or the name itself; the counters are deleted after two days at the latest.",
          "Each retrieval of an invoice is recorded with time and access route (link or search), without the IP address. The record is deleted together with the invoice.",
          "If a buyer asks for different invoice details through the personal link (company, billing address, VAT ID, message), they are stored encrypted and shown to the merchant for a decision. They are deleted 30 days after the decision, a request never decided 90 days after it was received; an invoice newly issued as a result is kept like any invoice.",
          "In the portal NovaDash sets only one technically necessary cookie that protects the forms, no analytics or advertising cookies.",
        ],
      ],
    },
    {
      title: "Buyer data: recipients",
      body: [
        "Buyer data is not sold. It only goes to recipients needed for order handling:",
        [
          "Hosting provider (Finland, EU): servers, database and backups",
          "Carriers and shipping platforms the merchant connects (Germany, Netherlands; EU): recipient data for the label",
          "Fulfilment warehouse (Germany, EU), only if the merchant uses fulfilment: name, address and ordered items",
          "Email provider (Austria, EU): emails sent by the application, for example return labels to buyers",
          "Shipment tracking service (servers in the USA): only tracking number, carrier and an internal reference, no names or addresses",
          "Provider of the security check in the invoice portal (USA), only for the search without a link: technical connection and browser data of visitors, including the IP address, no order or invoice data",
          "Providers for operational logs and error monitoring (data storage in the EU): without buyers' names, addresses and contact details",
          "Messenger service, only if the merchant turns on warehouse notifications: item numbers, stock levels and, on errors, the order number and the warehouse’s error message",
        ],
        "Marketplaces and shop systems are not recipients on behalf of NovaDash: they are the source of the data and receive shipment confirmations (tracking number, carrier), the status of returns and stock quantities under their own responsibility; their own privacy policies apply.",
      ],
    },
    {
      title: "Transfers outside the EU",
      body: [
        "Tracking numbers go to a shipment tracking service that processes them on servers in the USA. The basis is the European Commission’s Standard Contractual Clauses (Art. 46(2)(c) GDPR); no names or addresses are included.",
        "If a merchant turns on warehouse notifications by messenger, the messenger service stores data of users from the EEA in data centres in the Netherlands; the company is based outside the EU.",
        "The provider of the security check in the invoice portal also processes visitors’ connection data in the USA; the basis is the EU-U.S. Data Privacy Framework and the EU Standard Contractual Clauses.",
        "For merchant accounts, the provider of the security check at registration and sign-in and the payment service provider also receive data in the USA (section “Merchant accounts”); the basis is the EU-U.S. Data Privacy Framework and the EU Standard Contractual Clauses. With your consent at registration, the advertising providers may also process data in the USA (section “Advertising and conversion measurement”). All other recipients process the data in the EU.",
      ],
    },
    {
      title: "Requests from buyers",
      body: [
        "Buyers with questions about their data are best placed to contact the merchant they ordered from, as the merchant is the controller. If such a request reaches us, we forward it to the merchant without undue delay.",
        "We support merchants with access, rectification, erasure and restriction: on their instruction we compile, correct or delete the data stored about a buyer in time for the statutory deadline to be met. Requests to info@novadash.eu.",
      ],
    },
    {
      title: "Your rights",
      body: [
        "You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to object to processing based on legitimate interests (Art. 21). You can withdraw a consent at any time with effect for the future (Art. 7(3)). Please contact info@novadash.eu.",
        "You may also lodge a complaint with a data protection supervisory authority, in Austria the Data Protection Authority (Datenschutzbehörde), Barichgasse 40–42, 1030 Vienna (www.dsb.gv.at).",
        "No automated decision-making, including profiling, takes place.",
      ],
    },
    {
      title: "Changes",
      body: [
        "This privacy policy is updated when NovaDash, a recipient or a retention period changes. The version published here applies.",
      ],
    },
  ],
};

const termsDe: LegalDoc = {
  updated: "20. Dezember 2026",
  sections: [
    {
      title: "Geltungsbereich",
      body: [
        "Diese Allgemeinen Geschäftsbedingungen gelten für alle Verträge über die Nutzung der Software-Plattform NovaDash zwischen dem im {imprint} genannten Betreiber (nachfolgend „Anbieter“) und seinen Kunden.",
        "NovaDash richtet sich ausschließlich an Unternehmer im Sinne des § 1 KSchG. Verträge mit Verbrauchern werden nicht geschlossen.",
        "Abweichende Bedingungen des Kunden gelten nur, wenn der Anbieter ihnen ausdrücklich schriftlich zustimmt.",
      ],
    },
    {
      title: "Vertragsschluss",
      body: [
        "Die Darstellung auf der Website ist kein bindendes Angebot. Der Vertrag kommt zustande, wenn der Anbieter einen Antrag des Kunden (z. B. eine Registrierung oder Early-Access-Anfrage) annimmt und den Zugang zur Plattform freischaltet.",
        "Ein kostenpflichtiges Abo kommt zustande, wenn der Kunde es in NovaDash unter Einstellungen → Abrechnung auswählt und den Bezahlvorgang auf der Bezahlseite von Stripe abschließt. Die dabei angezeigten Abo-Bedingungen (Preis, Abrechnungszeitraum, Testzeitraum, Erweiterungen) sind Teil des Vertrags.",
      ],
    },
    {
      title: "Leistungen",
      body: [
        "Der Anbieter stellt dem Kunden NovaDash als webbasierte Software (Software as a Service) über das Internet zur Verfügung. Der Leistungsumfang ergibt sich aus dem gebuchten Abo (Grundpaket und gebuchte Erweiterungen wie das Retourenportal oder Rechnungen) bzw. der individuellen Vereinbarung.",
        "NovaDash verbindet sich mit Diensten Dritter (insbesondere Marktplätzen und Versanddienstleistern). Deren Verfügbarkeit, Schnittstellen und Bedingungen liegen außerhalb des Einflusses des Anbieters. Ändert ein Drittanbieter seine Schnittstelle, passt der Anbieter die Anbindung in angemessener Frist an; ein Anspruch auf eine bestimmte Integration besteht nicht.",
        "Der Anbieter entwickelt NovaDash laufend weiter und darf Funktionen ändern, sofern der vertragliche Kernnutzen erhalten bleibt. In der Pilot- und Early-Access-Phase können Funktionen eingeschränkt oder vorläufig sein.",
      ],
    },
    {
      title: "Verfügbarkeit",
      body: [
        "Der Anbieter bemüht sich um eine möglichst hohe Verfügbarkeit. Vorübergehende Unterbrechungen durch Wartung, Sicherheitsmaßnahmen oder Störungen außerhalb seines Einflussbereichs sind möglich. Planbare Wartungen werden nach Möglichkeit außerhalb der üblichen Geschäftszeiten durchgeführt. Eine bestimmte Verfügbarkeit gilt nur, wenn sie ausdrücklich vereinbart ist.",
      ],
    },
    {
      title: "Pflichten des Kunden",
      body: [
        [
          "Zugangsdaten geheim halten und den Anbieter bei Verdacht auf Missbrauch unverzüglich informieren.",
          "Die Plattform nur im Rahmen der geltenden Gesetze und der Bedingungen der verbundenen Marktplätze und Versanddienste nutzen.",
          "Sicherstellen, dass er zur Verarbeitung der übermittelten Daten berechtigt ist.",
          "Versandlabels, Zolldokumente und übermittelte Daten vor der Verwendung auf Richtigkeit prüfen.",
        ],
      ],
    },
    {
      title: "Erweiterung „Rechnungen“",
      body: [
        "Mit der Erweiterung „Rechnungen“ kann der Kunde in NovaDash Rechnungen zu seinen Bestellungen sowie Stornorechnungen und Rechnungskorrekturen erstellen. Aussteller dieser Belege ist ausschließlich der Kunde; sie ergehen in seinem Namen an seine Käufer. Der Anbieter stellt nur das Werkzeug bereit und wird weder Aussteller der Belege noch Vertragspartner der Käufer.",
        "Die Erweiterung steht Kunden mit Sitz in Österreich oder Deutschland offen.",
        "Vor der ersten Rechnung legt der Kunde in NovaDash seine steuerlichen Angaben fest, insbesondere Sitzland, Besteuerung (Kleinunternehmer oder regelbesteuert), Teilnahme am One-Stop-Shop (OSS) sowie UID-Nummer bzw. Steuernummer, und bestätigt, dass er für den Inhalt seiner Rechnungen verantwortlich ist. Ändert er die Angaben, bestätigt er sie erneut. NovaDash wendet die Angaben an und weist auf erkennbare Widersprüche hin, prüft sie aber nicht auf Richtigkeit. Der Anbieter erbringt keine Steuer- oder Rechtsberatung.",
        "Der Kunde ist für Inhalt, Richtigkeit und steuerliche Behandlung seiner Rechnungen verantwortlich und prüft sie, bevor er sie weitergibt. Fehlerhafte Rechnungen berichtigt er über Storno oder Rechnungskorrektur in NovaDash.",
        "Ohne gebuchte Erweiterung und im Lesemodus kann der Kunde keine neuen Rechnungen erstellen. Bereits erstellte Rechnungen kann er weiterhin abrufen, herunterladen, exportieren, stornieren und korrigieren.",
        "Die gesetzliche Aufbewahrungspflicht für die Rechnungen liegt beim Kunden. Er kann die Belege jederzeit exportieren. Wie lange NovaDash die Belege speichert, regelt der Vertrag über die Auftragsverarbeitung ({avv}).",
        "Der Anbieter kann das Erstellen neuer Rechnungen für ein Konto sperren, wenn ein begründeter Verdacht auf Missbrauch oder auf offensichtlich falsche steuerliche Angaben besteht. Die Sperre wird dem Kunden in NovaDash angezeigt. Abrufen, Exportieren, Stornieren und Korrigieren bestehender Rechnungen bleiben möglich.",
      ],
    },
    {
      title: "Nutzungsrechte",
      body: [
        "Der Kunde erhält für die Vertragslaufzeit ein nicht ausschließliches, nicht übertragbares Recht, NovaDash für eigene geschäftliche Zwecke zu nutzen. Die Daten des Kunden bleiben sein Eigentum; er kann sie während der Laufzeit exportieren.",
      ],
    },
    {
      title: "Preise und Zahlung",
      body: [
        "Es gelten die Preise, die in NovaDash vor dem Abschluss angezeigt werden. Sie enthalten die gesetzliche Umsatzsteuer. Bei Unternehmen mit gültiger UID-Nummer kann die Steuerschuld auf den Kunden übergehen (Reverse Charge); der Betrag bleibt dann gleich und enthält keine Umsatzsteuer.",
        "Bezahlt wird über Stripe Managed Payments. Bezahlvorgang, Rechnung und Umsatzsteuer übernimmt Link (Sold through Link, LLC), ein Unternehmen der Stripe-Gruppe; die Rechnung stellt Link im eigenen Namen aus. Für den Bezahlvorgang gelten ergänzend die Bedingungen von Link für Käufe „Verkauft über Link“ (link.com/terms).",
        "Abgebucht wird im Voraus für den gewählten Abrechnungszeitraum (Monat oder Jahr) vom Zahlungsmittel, das der Kunde auf der Bezahlseite hinterlegt, erstmals bei Abschluss bzw. am Ende des Testzeitraums. Wird eine Erweiterung während eines laufenden Zeitraums dazugebucht, wird sie für den Rest dieses Zeitraums anteilig sofort berechnet.",
        "Neue Kunden können NovaDash einmalig 14 Tage ab der Registrierung kostenlos testen, im Umfang des Grundpakets einschließlich des Retourenportals. Rechnungen erstellen kann der Kunde im Testzeitraum nur, wenn er das Abo mit der Erweiterung „Rechnungen“ abschließt. Ein Zahlungsmittel ist für den Testzeitraum nicht nötig, und der Testzeitraum geht nicht automatisch in ein kostenpflichtiges Abo über. Schließt der Kunde das Abo schon während des Testzeitraums ab, erfolgt die erste Abbuchung nicht vor dessen Ende. Besteht nach Ablauf des Testzeitraums kein Abo, wechselt das Konto in den Lesemodus: Daten ansehen und exportieren bleibt möglich, Abgleiche, Etiketten und automatische Abläufe ruhen, bis ein Abo besteht.",
        "Schlägt eine Abbuchung fehl, wird sie während rund zwei Wochen erneut versucht, und der Kunde wird in NovaDash darauf hingewiesen. Gelingt sie nicht, endet das Abo und das Konto wechselt in den Lesemodus: Daten ansehen und exportieren bleibt möglich, Abgleiche, Etiketten und automatische Abläufe ruhen, bis wieder ein Abo besteht.",
        "Bezahlte Zeiträume werden bei Kündigung oder Abbestellung nicht anteilig erstattet. Unberührt bleiben die Erstattungsrichtlinie von Link (support.link.com/questions/sold-through-link-refunds) und gesetzliche Ansprüche.",
      ],
    },
    {
      title: "Laufzeit und Kündigung",
      body: [
        "Ein Abo läuft für den gewählten Abrechnungszeitraum (Monat oder Jahr) und verlängert sich automatisch um denselben Zeitraum zum selben Preis, wenn es nicht vor dessen Ende gekündigt wird.",
        "Der Kunde kann jederzeit zum Ende des laufenden Zeitraums kündigen: in NovaDash unter Einstellungen → Abrechnung → „Abo verwalten“, über sein Link-Konto oder per E-Mail an info@novadash.eu. Bis zum Ende des bezahlten Zeitraums bleibt der gebuchte Umfang freigeschaltet. Erweiterungen wie das Retourenportal oder Rechnungen kann der Kunde in NovaDash einzeln abbestellen; sie laufen bis zum Ende des bezahlten Zeitraums weiter.",
        "Der Anbieter kann ein Abo mit einer Frist von vier Wochen zum Ende eines Abrechnungszeitraums kündigen. Das Recht beider Seiten zur außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt.",
        "Endet das Abo, bleibt das Konto im Lesemodus bestehen. Das Konto insgesamt kann der Kunde jederzeit per E-Mail auflösen; danach werden seine Daten gelöscht, soweit keine gesetzlichen Aufbewahrungspflichten bestehen. Der Kunde ist dafür verantwortlich, benötigte Daten vorher zu exportieren.",
      ],
    },
    {
      title: "Datenschutz",
      body: [
        "Soweit der Anbieter personenbezogene Daten im Auftrag des Kunden verarbeitet, geschieht dies auf Grundlage des Vertrags über die Auftragsverarbeitung nach Art. 28 DSGVO ({avv}), der Bestandteil dieses Vertrags ist. Die eingesetzten Unterauftragsverarbeiter sind darin aufgeführt. Im Übrigen gilt die {privacy}.",
      ],
    },
    {
      title: "Haftung",
      body: [
        "Der Anbieter haftet unbeschränkt für Vorsatz und grobe Fahrlässigkeit sowie für Personenschäden. Für leichte Fahrlässigkeit ist die Haftung ausgeschlossen.",
        "Die Haftung ist der Höhe nach auf die vom Kunden in den letzten 12 Monaten vor dem Schadensereignis gezahlten Entgelte begrenzt. Die Haftung für entgangenen Gewinn, Folgeschäden und reine Vermögensschäden ist ausgeschlossen, soweit gesetzlich zulässig.",
        "Der Anbieter haftet nicht für Ausfälle, Fehler oder Änderungen von Diensten Dritter (insbesondere Marktplätze und Versanddienstleister) und nicht für Schäden aus fehlerhaften Daten, die der Kunde oder ein Drittanbieter übermittelt hat.",
      ],
    },
    {
      title: "Änderungen dieser AGB",
      body: [
        "Der Anbieter kann diese AGB mit Wirkung für die Zukunft ändern. Er teilt Änderungen mindestens vier Wochen vor ihrem Inkrafttreten per E-Mail mit. Widerspricht der Kunde nicht innerhalb dieser Frist, gelten die Änderungen als angenommen; auf diese Folge wird in der Mitteilung hingewiesen. Im Fall eines Widerspruchs kann jede Seite den Vertrag zum Inkrafttreten der Änderung kündigen. Das gilt auch für Preisänderungen laufender Abos; sie wirken ab dem ersten Abrechnungszeitraum nach Inkrafttreten.",
      ],
    },
    {
      title: "Schlussbestimmungen",
      body: [
        "Es gilt österreichisches Recht unter Ausschluss des UN-Kaufrechts und der Verweisungsnormen des internationalen Privatrechts. Gerichtsstand ist das für Salzburg sachlich zuständige Gericht.",
        "Erklärungen in Textform (z. B. E-Mail) genügen, sofern nicht ausdrücklich anders bestimmt. Sollte eine Bestimmung unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.",
      ],
    },
  ],
};

const termsEn: LegalDoc = {
  updated: "20 December 2026",
  intro: "This English version is provided for convenience. In case of any discrepancy, the German version prevails.",
  sections: [
    {
      title: "Scope",
      body: [
        "These General Terms and Conditions apply to all contracts for the use of the NovaDash software platform between the operator named in the {imprint} (the “Provider”) and its customers.",
        "NovaDash is offered exclusively to businesses within the meaning of § 1 of the Austrian Consumer Protection Act (KSchG). No contracts are concluded with consumers.",
        "Deviating terms of the customer apply only if the Provider expressly agrees to them in writing.",
      ],
    },
    {
      title: "Conclusion of contract",
      body: [
        "The presentation on the website is not a binding offer. The contract is concluded when the Provider accepts a customer request (e.g. a registration or early-access request) and activates access to the platform.",
        "A paid subscription is concluded when the customer selects it in NovaDash under Settings → Billing and completes the payment on Stripe’s checkout page. The subscription terms shown in the process (price, billing period, trial, add-ons) form part of the contract.",
      ],
    },
    {
      title: "Services",
      body: [
        "The Provider makes NovaDash available to the customer as web-based software (software as a service) over the internet. The scope of services follows from the subscription booked (base plan and add-ons such as the returns portal or invoices) or the individual agreement.",
        "NovaDash connects to third-party services (in particular marketplaces and shipping providers). Their availability, interfaces and terms are outside the Provider’s control. If a third party changes its interface, the Provider adapts the connection within a reasonable period; there is no entitlement to any particular integration.",
        "The Provider continuously develops NovaDash and may change features as long as the core contractual benefit is preserved. During the pilot and early-access phase, features may be limited or preliminary.",
      ],
    },
    {
      title: "Availability",
      body: [
        "The Provider strives for the highest possible availability. Temporary interruptions due to maintenance, security measures or disruptions beyond its control may occur. Planned maintenance is carried out outside normal business hours where possible. A specific availability applies only if expressly agreed.",
      ],
    },
    {
      title: "Customer obligations",
      body: [
        [
          "Keep access credentials confidential and inform the Provider immediately of any suspected misuse.",
          "Use the platform only in accordance with applicable law and the terms of the connected marketplaces and shipping services.",
          "Ensure it is entitled to process the data it submits.",
          "Check shipping labels, customs documents and transmitted data for accuracy before use.",
        ],
      ],
    },
    {
      title: "“Invoices” add-on",
      body: [
        "With the “Invoices” add-on, the customer can create invoices for its orders as well as cancellation invoices and invoice corrections in NovaDash. The customer alone is the issuer of these documents; they are issued in its name to its buyers. The Provider only supplies the tool and becomes neither the issuer of the documents nor a contracting party of the buyers.",
        "The add-on is available to customers established in Austria or Germany.",
        "Before the first invoice, the customer sets its tax details in NovaDash, in particular country of establishment, tax status (small business or standard VAT), participation in the One-Stop Shop (OSS) and VAT ID or tax number, and confirms that it is responsible for the content of its invoices. If it changes these details, it confirms them again. NovaDash applies the details and points out recognisable inconsistencies, but does not check them for correctness. The Provider does not give tax or legal advice.",
        "The customer is responsible for the content, correctness and tax treatment of its invoices and checks them before passing them on. It corrects incorrect invoices through cancellation or invoice correction in NovaDash.",
        "Without the add-on and in read-only mode, the customer cannot create new invoices. It can still view, download, export, cancel and correct invoices already created.",
        "The statutory retention obligation for the invoices lies with the customer. It can export the documents at any time. How long NovaDash stores the documents is governed by the data processing agreement ({avv}).",
        "The Provider may block the creation of new invoices for an account if there is a reasonable suspicion of misuse or of obviously incorrect tax details. The block is shown to the customer in NovaDash. Viewing, exporting, cancelling and correcting existing invoices remain possible.",
      ],
    },
    {
      title: "Rights of use",
      body: [
        "For the term of the contract, the customer receives a non-exclusive, non-transferable right to use NovaDash for its own business purposes. The customer’s data remains its property; it can export it during the term.",
      ],
    },
    {
      title: "Prices and payment",
      body: [
        "The prices shown in NovaDash before the purchase apply. They include statutory VAT. For businesses with a valid VAT ID, the reverse-charge mechanism may apply; the amount then stays the same and contains no VAT.",
        "Payment is processed through Stripe Managed Payments. Link (Sold through Link, LLC), a Stripe group company, handles the payment, the invoice and VAT and issues the invoice in its own name. Link’s terms for purchases “Sold through Link” (link.com/terms) additionally apply to the payment process.",
        "Fees are charged in advance for the chosen billing period (month or year) to the payment method the customer provides on the checkout page, first at purchase or at the end of the trial. An add-on booked during a running period is charged immediately and pro rata for the rest of that period.",
        "New customers can test NovaDash free of charge once, for 14 days from registration, with the base package including the returns portal. During the trial, the customer can create invoices only if it takes out the subscription with the “Invoices” add-on. No payment method is required for the trial, and the trial does not convert into a paid subscription automatically. If the customer takes out the subscription during the trial, the first charge does not take place before the trial ends. If no subscription exists when the trial ends, the account switches to read-only mode: viewing and exporting data remain possible, while syncs, labels and automated processes pause until a subscription exists.",
        "If a charge fails, it is retried over about two weeks and the customer is notified in NovaDash. If it does not succeed, the subscription ends and the account switches to read-only mode: viewing and exporting data remain possible, while syncs, labels and automated processes pause until a subscription exists again.",
        "Paid periods are not refunded pro rata on cancellation or removal of an add-on. Link’s refund policy (support.link.com/questions/sold-through-link-refunds) and statutory claims remain unaffected.",
      ],
    },
    {
      title: "Term and termination",
      body: [
        "A subscription runs for the chosen billing period (month or year) and renews automatically for the same period at the same price unless cancelled before the period ends.",
        "The customer may cancel at any time with effect from the end of the current period: in NovaDash under Settings → Billing → “Manage subscription”, via its Link account or by email to info@novadash.eu. The booked scope stays available until the end of the paid period. Add-ons such as the returns portal or invoices can be removed individually in NovaDash and remain active until the end of the paid period.",
        "The Provider may cancel a subscription with four weeks’ notice to the end of a billing period. The right of both parties to terminate for good cause remains unaffected.",
        "When the subscription ends, the account remains in read-only mode. The customer may close the account as a whole at any time by email; its data is then deleted unless statutory retention obligations apply. The customer is responsible for exporting any data it needs beforehand.",
      ],
    },
    {
      title: "Data protection",
      body: [
        "Where the Provider processes personal data on behalf of the customer, it does so under the data processing agreement pursuant to Art. 28 GDPR ({avv}), which forms part of this contract. The sub-processors used are listed therein. The {privacy} applies otherwise.",
      ],
    },
    {
      title: "Liability",
      body: [
        "The Provider is liable without limitation for intent and gross negligence and for personal injury. Liability for slight negligence is excluded.",
        "Liability is limited in amount to the fees paid by the customer in the 12 months preceding the event causing the damage. Liability for lost profits, consequential damages and pure economic loss is excluded to the extent permitted by law.",
        "The Provider is not liable for outages, errors or changes of third-party services (in particular marketplaces and shipping providers), nor for damage resulting from incorrect data supplied by the customer or a third party.",
      ],
    },
    {
      title: "Changes to these terms",
      body: [
        "The Provider may amend these terms with effect for the future. It will announce changes by email at least four weeks before they take effect. If the customer does not object within this period, the changes are deemed accepted; the notice will point out this consequence. In case of objection, either party may terminate the contract as of the date the change takes effect. This also applies to price changes for running subscriptions; they take effect from the first billing period after the change comes into force.",
      ],
    },
    {
      title: "Final provisions",
      body: [
        "Austrian law applies, excluding the UN Convention on Contracts for the International Sale of Goods and the conflict-of-law rules. Place of jurisdiction is the competent court for Salzburg.",
        "Declarations in text form (e.g. email) are sufficient unless expressly stated otherwise. Should any provision be invalid, the validity of the remaining provisions remains unaffected.",
      ],
    },
  ],
};

// Data processing agreement (Art. 28 GDPR) for merchants. Part of the terms.
// Sub-processors as in docs/policies/sub-processor-liste.md (josgelt/nova),
// as of 2026-12-21 (Cloudflare for the buyers' invoice portal). Keep the
// annex in step with that list.
const avvDe: LegalDoc = {
  updated: "21. Dezember 2026",
  intro:
    "Vertrag über die Auftragsverarbeitung nach Art. 28 DSGVO („AVV“), Fassung vom 21. Dezember 2026. Er ist Bestandteil der {terms} zwischen dem Kunden und dem im {imprint} genannten Betreiber.",
  sections: [
    {
      title: "Parteien und Geltung",
      body: [
        "Verantwortlicher ist der Kunde, der NovaDash nach den {terms} nutzt (nachfolgend „Kunde“). Auftragsverarbeiter ist der im {imprint} genannte Betreiber (nachfolgend „Anbieter“).",
        "Dieser AVV gilt für alle personenbezogenen Daten, die der Anbieter bei der Erbringung von NovaDash im Auftrag des Kunden verarbeitet. Er gilt ab Beginn der Nutzung; einer gesonderten Unterzeichnung bedarf es nicht. Bei Widersprüchen geht er in Fragen des Datenschutzes den AGB vor.",
        "Kontodaten der Nutzer des Kunden (etwa Benutzername, E-Mail-Adresse, Anmeldedaten) und Abrechnungsdaten verarbeitet der Anbieter als eigener Verantwortlicher; dafür gilt die {privacy}.",
      ],
    },
    {
      title: "Gegenstand und Dauer",
      body: [
        "Gegenstand ist die Verarbeitung der Bestell-, Versand- und Retourendaten der Käufer des Kunden, die NovaDash aus den vom Kunden verbundenen Marktplätzen und Shopsystemen erhält (Amazon, eBay, Etsy, Shopify, Shopware, WooCommerce, Ecwid), sowie der Daten, die der Kunde selbst in NovaDash erfasst.",
        "Der AVV gilt für die Dauer des Vertrags über die Nutzung von NovaDash. Die Pflichten zur Vertraulichkeit und zur Löschung (Abschnitt 11) gelten darüber hinaus, bis alle Daten gelöscht sind.",
      ],
    },
    {
      title: "Art und Zweck der Verarbeitung",
      body: [
        "Art der Verarbeitung: Abrufen der Daten über die Schnittstellen der vom Kunden verbundenen Marktplätze und Shops, Speichern, Ordnen, Anzeigen, Übermitteln an die vom Kunden verbundenen Versand- und Fulfillment-Dienstleister, Rückmelden von Versand- und Bestandsdaten an die Marktplätze, Erstellen von Etiketten, Rechnungen und Zollerklärungen sowie Löschen.",
        "Zweck ist ausschließlich die Abwicklung der Bestellungen des Kunden:",
        [
          "Bestellungen zusammenführen, anzeigen und bearbeiten",
          "Versand- und Retourenlabels erstellen und drucken",
          "Versandbestätigungen an die Marktplätze melden und Sendungen verfolgen",
          "Retouren und Erstattungen erfassen, auf Wunsch über ein Retourenportal",
          "Bestände mit den Marktplätzen abgleichen",
          "Bestellungen an ein Fulfillment-Lager übergeben, sofern der Kunde das nutzt",
          "Rechnungen und Zollerklärungen im Namen des Kunden erstellen, sofern der Kunde diese Funktionen nutzt",
          "Rechnungen über ein Rechnungsportal für die Käufer des Kunden bereitstellen und deren Änderungswünsche an den Kunden weitergeben, sofern der Kunde das Rechnungsportal nutzt",
        ],
        "Eine Verwendung zu anderen Zwecken, insbesondere Verkauf, Werbung, Profilbildung oder die Zusammenführung mit Daten anderer Kunden, ist ausgeschlossen.",
      ],
    },
    {
      title: "Arten der Daten und betroffene Personen",
      body: [
        "Betroffene Personen sind die Käufer des Kunden, Empfänger von Sendungen, Absender von Rücksendungen und Besucher des Rechnungsportals.",
        "Arten der Daten:",
        [
          "Name, Lieferanschrift (Straße, Hausnummer, Adresszusatz, Postleitzahl, Ort, Land), E-Mail-Adresse und Telefonnummer, soweit der Marktplatz sie übermittelt",
          "Kennung des Käufers beim Marktplatz, soweit die Schnittstelle sie liefert",
          "Bestell- und Positionsnummern, bestellte Artikel, Mengen, Preise und Beträge",
          "Sendungsnummern, Versanddienst, Paketstatus, Versand- und Retourenlabels",
          "Rücksendegründe, Retourenstatus und Erstattungsbeträge",
          "Rechnungen und Zollerklärungen, sofern der Kunde diese Funktionen nutzt",
          "im Rechnungsportal: Bestellnummer und Nachname zur Suche, Änderungswünsche zur Rechnung (Firma, Rechnungsanschrift, UID-Nummer, Nachricht) sowie technische Verbindungs- und Browserdaten der Besucher für die Sicherheitsprüfung",
        ],
        "Besondere Kategorien personenbezogener Daten (Art. 9 DSGVO) sind nicht Gegenstand der Verarbeitung.",
      ],
    },
    {
      title: "Weisungen",
      body: [
        "Der Anbieter verarbeitet die Daten nur auf dokumentierte Weisung des Kunden, auch in Bezug auf eine Übermittlung in ein Drittland, es sei denn, er ist durch Unionsrecht oder österreichisches Recht zur Verarbeitung verpflichtet. In diesem Fall teilt er dem Kunden diese rechtlichen Anforderungen vor der Verarbeitung mit, sofern das Recht eine solche Mitteilung nicht verbietet.",
        "Weisungen sind dieser AVV, die {terms} sowie die Einstellungen und Aktionen des Kunden in NovaDash, etwa das Verbinden eines Marktplatzes oder Versanddienstes, das Erstellen eines Labels oder eine Löschung. Weitere Weisungen erteilt der Kunde in Textform an info@novadash.eu.",
        "Ist der Anbieter der Ansicht, dass eine Weisung gegen die DSGVO oder andere Datenschutzvorschriften verstößt, informiert er den Kunden unverzüglich.",
      ],
    },
    {
      title: "Vertraulichkeit",
      body: [
        "Der Anbieter gewährt Zugang zu den Daten nur Personen, die ihn für die Erbringung von NovaDash benötigen und die zur Vertraulichkeit verpflichtet sind oder einer gesetzlichen Verschwiegenheitspflicht unterliegen. Er wahrt das Datengeheimnis nach § 6 Datenschutzgesetz (DSG).",
      ],
    },
    {
      title: "Technische und organisatorische Maßnahmen",
      body: [
        "Der Anbieter trifft die nach Art. 32 DSGVO erforderlichen Maßnahmen. Dazu gehören derzeit:",
        [
          "Betrieb auf Servern in einem Rechenzentrum in Helsinki, Finnland (EU)",
          "Verschlüsselung von Name, Straße, E-Mail-Adresse und Telefonnummer der Käufer sowie der Zugangsdaten zu Marktplätzen und Versanddiensten mit AES-256-GCM",
          "Verschlüsselung aller Verbindungen mit TLS 1.2 oder 1.3, auch zwischen Anwendung und Datenbank",
          "Pflicht zur Zwei-Faktor-Anmeldung für alle Konten; Passwörter nur als nicht umkehrbarer Hashwert",
          "strikte Trennung der Kunden: Jeder Kunde sieht nur seine eigenen Daten; Rollen mit abgestuften Rechten innerhalb eines Kundenkontos",
          "Protokollierung jedes Zugriffs auf Käuferdaten; Namen, Anschriften, E-Mail-Adressen und Passwörter werden in Betriebsprotokollen vor dem Schreiben unkenntlich gemacht",
          "tägliche, verschlüsselte Datensicherung auf einem getrennten Speicher in der EU, Aufbewahrung 14 Tage",
          "automatische Löschung von Name, Anschrift und Kontaktdaten der Käufer 30 Tage nach der Zustellung",
        ],
        "Der Anbieter darf die Maßnahmen an den Stand der Technik anpassen, sofern das Schutzniveau nicht unterschritten wird.",
      ],
    },
    {
      title: "Unterauftragsverarbeiter",
      body: [
        "Der Kunde erteilt die allgemeine Genehmigung, Unterauftragsverarbeiter einzusetzen. Die derzeit eingesetzten sind in Abschnitt 14 aufgeführt. Versanddienstleister und Fulfillment-Lager setzt der Anbieter nur ein, wenn der Kunde sie in NovaDash verbindet.",
        "Der Anbieter informiert den Kunden mindestens vier Wochen, bevor ein neuer Unterauftragsverarbeiter Daten erhält oder ein bestehender ersetzt wird, per E-Mail oder in NovaDash unter „Neuigkeiten“. Der Kunde kann der Änderung innerhalb dieser Frist aus wichtigem datenschutzrechtlichem Grund widersprechen. Einigen sich die Parteien nicht, kann jede Seite den Vertrag zum Zeitpunkt der Änderung kündigen.",
        "Der Anbieter verpflichtet jeden Unterauftragsverarbeiter vertraglich auf die Datenschutzpflichten dieses AVV (Art. 28 Abs. 4 DSGVO). Kommt ein Unterauftragsverarbeiter seinen Pflichten nicht nach, haftet der Anbieter gegenüber dem Kunden für dessen Pflichterfüllung.",
        "Daten werden nur dann in ein Land außerhalb der EU oder des EWR übermittelt, wenn die Voraussetzungen der Art. 44 bis 49 DSGVO erfüllt sind; die jeweilige Grundlage ist in Abschnitt 14 angegeben.",
      ],
    },
    {
      title: "Unterstützung bei Anfragen betroffener Personen",
      body: [
        "Der Anbieter unterstützt den Kunden mit geeigneten technischen und organisatorischen Maßnahmen dabei, Anträge betroffener Personen auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch zu beantworten.",
        "In NovaDash kann der Kunde die Daten seiner Bestellungen einsehen und exportieren. Darüber hinaus stellt der Anbieter auf Weisung die zu einer Person gespeicherten Daten zusammen, berichtigt, löscht oder schränkt sie ein, und zwar so rechtzeitig, dass der Kunde die Frist des Art. 12 Abs. 3 DSGVO einhalten kann.",
        "Wendet sich eine betroffene Person direkt an den Anbieter, leitet er die Anfrage unverzüglich an den Kunden weiter und beantwortet sie nicht selbst, es sei denn, der Kunde weist ihn dazu an.",
      ],
    },
    {
      title: "Sicherheit und Meldung von Datenschutzverletzungen",
      body: [
        "Der Anbieter unterstützt den Kunden bei der Einhaltung der Pflichten aus Art. 32 bis 36 DSGVO, insbesondere bei einer Datenschutz-Folgenabschätzung und einer vorherigen Konsultation der Aufsichtsbehörde, und stellt ihm die dafür nötigen Informationen zur Verfügung.",
        "Wird dem Anbieter eine Verletzung des Schutzes personenbezogener Daten bekannt, die Daten des Kunden betrifft, meldet er sie dem Kunden unverzüglich, spätestens innerhalb von 24 Stunden, per E-Mail an die im Kundenkonto hinterlegte Adresse. Die Meldung enthält, soweit bekannt, die Art der Verletzung, die betroffenen Kategorien und die ungefähre Zahl der betroffenen Personen und Datensätze, die wahrscheinlichen Folgen, die ergriffenen oder vorgeschlagenen Maßnahmen und eine Kontaktstelle. Fehlende Angaben reicht er nach, sobald sie vorliegen.",
        "Der Anbieter ergreift unverzüglich Maßnahmen, um die Verletzung einzudämmen und ihre Folgen zu mindern. Meldungen an die Aufsichtsbehörde und an betroffene Personen obliegen dem Kunden; der Anbieter unterstützt ihn dabei. Betrifft eine Verletzung Daten aus Amazon, meldet der Anbieter sie zusätzlich Amazon nach dessen Vorgaben.",
      ],
    },
    {
      title: "Löschung und Rückgabe",
      body: [
        "Während der Vertragslaufzeit, auch im Lesemodus nach Ende eines Abos, kann der Kunde seine Daten jederzeit exportieren. Nach Ende des Vertrags löscht der Anbieter alle im Auftrag verarbeiteten personenbezogenen Daten innerhalb von 30 Tagen; dasselbe gilt für die Daten eines Marktplatzes, dessen Verbindung der Kunde trennt. Aus den Datensicherungen verschwinden sie mit deren Ablauf nach 14 Tagen.",
        "Rechnungen, die NovaDash im Namen des Kunden erstellt hat, bewahrt der Anbieter auf Weisung des Kunden bis zum Ende der für den Kunden geltenden gesetzlichen Aufbewahrungsfrist auf (Österreich 7, Deutschland 8, sonst 10 Jahre ab Ende des Ausstellungsjahres) und löscht sie danach. Verlangt der Kunde nach dem Export ihre vorzeitige Löschung, löscht der Anbieter sie innerhalb von 30 Tagen. Im Übrigen ist eine weitere Speicherung nur zulässig, soweit Unionsrecht oder österreichisches Recht sie vorschreibt.",
        "Auf Verlangen bestätigt der Anbieter die Löschung in Textform.",
      ],
    },
    {
      title: "Nachweise und Kontrollen",
      body: [
        "Der Anbieter stellt dem Kunden auf Anfrage alle Informationen zur Verfügung, die zum Nachweis der Einhaltung dieses AVV erforderlich sind, insbesondere eine aktuelle Beschreibung der technischen und organisatorischen Maßnahmen.",
        "Der Kunde oder ein von ihm beauftragter, zur Verschwiegenheit verpflichteter Prüfer kann die Einhaltung überprüfen, auch durch Inspektionen. Prüfungen werden mit angemessener Frist, in der Regel zwei Wochen, angekündigt, finden während der üblichen Geschäftszeiten statt und dürfen weder den Betrieb noch die Vertraulichkeit der Daten anderer Kunden beeinträchtigen. Für die Rechenzentren der Unterauftragsverarbeiter genügen deren Nachweise. Jede Partei trägt ihre eigenen Kosten.",
      ],
    },
    {
      title: "Haftung und Schlussbestimmungen",
      body: [
        "Für die Haftung gilt Art. 82 DSGVO; im Übrigen gelten die Haftungsregeln der {terms}.",
        "Änderungen dieses AVV teilt der Anbieter wie Änderungen der AGB mindestens vier Wochen vor ihrem Inkrafttreten mit; der Kunde kann widersprechen. Es gilt österreichisches Recht. Sollte eine Bestimmung unwirksam sein, bleibt der übrige AVV wirksam.",
      ],
    },
    {
      title: "Anlage: Unterauftragsverarbeiter (Stand 21. Dezember 2026)",
      body: [
        "Unterauftragsverarbeiter, die Daten aus der Auftragsverarbeitung erhalten (Anbieter – Zweck und Daten – Sitz bzw. Ort der Verarbeitung):",
        [
          "Hetzner Online GmbH – Hosting von Anwendung, Datenbank und Datensicherungen; alle Daten, Käuferdaten verschlüsselt – Rechenzentrum Helsinki, Finnland (EU); Datensicherung in der EU",
          "Sendcloud B.V. – Versand- und Retourenlabels, wenn vom Kunden verbunden; Name, Anschrift, E-Mail-Adresse, Telefonnummer, Sendungsdaten – Niederlande (EU)",
          "SendDrop GmbH – Versandlabels, wenn vom Kunden verbunden; Name, Anschrift, Sendungsdaten – Deutschland (EU)",
          "DHL Paket GmbH / Deutsche Post AG – Versandlabels und Sendungsverfolgung, wenn vom Kunden verbunden; Empfängerdaten auf dem Label, Sendungsnummern – Deutschland (EU)",
          "GLS – Versandlabels und Sendungsverfolgung, wenn vom Kunden verbunden; Empfängerdaten auf dem Label, Sendungsnummern – Niederlande / Deutschland (EU)",
          "LogoiX GmbH – Fulfillment (Lager, Kommissionierung, Versand), wenn vom Kunden genutzt; Name, Anschrift, Bestellpositionen – Deutschland (EU)",
          "Vastar Singapore Technology Pte. Ltd. (17TRACK) – Sendungsverfolgung; nur Sendungsnummer, Versanddienst und eine interne Bezugsnummer, keine Namen oder Anschriften – Sitz Singapur, Verarbeitung auf Servern in den USA; Grundlage: EU-Standardvertragsklauseln",
          "Functional Software, Inc. (Sentry) – Fehlerüberwachung; technische Fehlerdaten ohne Käuferdaten, Namen, Anschriften und E-Mail-Adressen werden vor dem Senden unkenntlich gemacht – Sitz USA, Datenhaltung in der EU-Region",
          "Better Stack – Verfügbarkeitsüberwachung und Betriebsprotokolle; Anwendungsprotokolle ohne Namen, Anschriften und E-Mail-Adressen, Server-Protokolle mit IP-Adressen – EU",
          "helloly GmbH – Versand der E-Mails der Anwendung und Postfächer; Inhalt der E-Mails, etwa Retourenlabels mit Name und Anschrift an Käufer oder der Link zum Rechnungsportal – Österreich (EU)",
          "Cloudflare, Inc. – Sicherheitsprüfung (Turnstile) im Rechnungsportal bei der Suche ohne Link, sofern der Kunde das Rechnungsportal nutzt; technische Verbindungs- und Browserdaten der Besucher, darunter die IP-Adresse, keine Bestell- oder Rechnungsdaten – USA; Grundlage: EU-US Data Privacy Framework und EU-Standardvertragsklauseln",
          "Telegram Messenger Inc. – Lagerbenachrichtigungen an den Telegram-Chat des Kunden, nur wenn der Kunde sie einschaltet; Artikelnummern, Bestände, bei Fehlern Bestellnummer und Fehlermeldung des Lagers – Sitz Britische Jungferninseln; Daten von Nutzern aus dem EWR in Rechenzentren in den Niederlanden",
        ],
        "Marktplätze und Shopsysteme (Amazon, eBay, Etsy, Shopify, Shopware, WooCommerce, Ecwid) sind keine Unterauftragsverarbeiter: Sie sind die Quelle der Daten und erhalten Rückmeldungen zu Versand, Retouren und Bestand in eigener Verantwortung.",
        "Zur Information: Die folgenden Dienstleister erhalten keine Daten aus der Auftragsverarbeitung, sondern nur Anmelde- bzw. Abrechnungsdaten des Kunden, für die der Anbieter selbst verantwortlich ist (siehe {privacy}):",
        [
          "Cloudflare, Inc. – Sicherheitsprüfung bei Registrierung und Anmeldung der Nutzer des Kunden; technische Verbindungsdaten der Anmeldenden, keine Bestell- oder Käuferdaten – USA; Grundlage: EU-US Data Privacy Framework und EU-Standardvertragsklauseln",
          "Stripe (Stripe Managed Payments) und Link (Sold through Link, LLC) – Abrechnung des NovaDash-Abos; Kundennummer, Abo-Kennungen und eine Rechnungs-E-Mail, keine Bestell- oder Käuferdaten – Irland / USA; Grundlage: EU-US Data Privacy Framework und EU-Standardvertragsklauseln",
          "Google Ireland Limited, Microsoft Ireland Operations Limited, Meta Platforms Ireland Limited – Erfolgsmessung von Werbeanzeigen, nur mit Einwilligung bei der Registrierung; die Klick-Kennung der Anzeige, über die sich der Kunde registriert hat, keine Bestell- oder Käuferdaten – Irland, Konzerne in den USA; eigene bzw. bei Meta gemeinsame Verantwortung, keine Unterauftragsverarbeiter",
        ],
      ],
    },
  ],
};

const avvEn: LegalDoc = {
  updated: "21 December 2026",
  intro:
    "Data processing agreement pursuant to Art. 28 GDPR (“DPA”), version of 21 December 2026. It forms part of the {terms} between the customer and the operator named in the {imprint}. This English version is provided for convenience. In case of any discrepancy, the German version prevails.",
  sections: [
    {
      title: "Parties and scope",
      body: [
        "The controller is the customer using NovaDash under the {terms} (the “Customer”). The processor is the operator named in the {imprint} (the “Provider”).",
        "This DPA applies to all personal data the Provider processes on behalf of the Customer when providing NovaDash. It applies from the start of use; no separate signature is required. In case of conflict it prevails over the terms in matters of data protection.",
        "The Provider processes account data of the Customer’s users (such as user name, email address, sign-in data) and billing data as a controller in its own right; the {privacy} applies to that.",
      ],
    },
    {
      title: "Subject matter and duration",
      body: [
        "The subject matter is the processing of the order, shipping and returns data of the Customer’s buyers that NovaDash receives from the marketplaces and shop systems the Customer has connected (Amazon, eBay, Etsy, Shopify, Shopware, WooCommerce, Ecwid), and of data the Customer enters in NovaDash itself.",
        "This DPA applies for the term of the contract for the use of NovaDash. The obligations of confidentiality and deletion (section 11) continue until all data has been deleted.",
      ],
    },
    {
      title: "Nature and purpose of processing",
      body: [
        "Nature of processing: retrieving data through the interfaces of the marketplaces and shops connected by the Customer, storing, organising, displaying, transmitting to the shipping and fulfilment providers connected by the Customer, reporting shipping and stock data back to the marketplaces, creating labels, invoices and customs declarations, and deleting.",
        "The sole purpose is processing the Customer’s orders:",
        [
          "Collecting, displaying and handling orders",
          "Creating and printing shipping and return labels",
          "Reporting shipment confirmations to the marketplaces and tracking shipments",
          "Recording returns and refunds, optionally through a returns portal",
          "Synchronising stock levels with the marketplaces",
          "Handing orders to a fulfilment warehouse if the Customer uses one",
          "Creating invoices and customs declarations in the Customer’s name if the Customer uses these features",
          "Providing invoices to the Customer’s buyers through an invoice portal and passing their change requests on to the Customer, if the Customer uses the invoice portal",
        ],
        "Use for any other purpose, in particular sale, advertising, profiling or combining with other customers’ data, is excluded.",
      ],
    },
    {
      title: "Types of data and data subjects",
      body: [
        "Data subjects are the Customer’s buyers, recipients of shipments, senders of returns and visitors of the invoice portal.",
        "Types of data:",
        [
          "Name, delivery address (street, house number, address supplement, postcode, city, country), email address and phone number where the marketplace provides them",
          "The buyer’s identifier at the marketplace where the interface provides it",
          "Order and line numbers, ordered items, quantities, prices and amounts",
          "Tracking numbers, carrier, parcel status, shipping and return labels",
          "Return reasons, return status and refund amounts",
          "Invoices and customs declarations if this feature is activated for the Customer’s account",
          "In the invoice portal: order number and last name for the search, change requests for the invoice (company, billing address, VAT ID, message) and technical connection and browser data of visitors for the security check",
        ],
        "Special categories of personal data (Art. 9 GDPR) are not processed.",
      ],
    },
    {
      title: "Instructions",
      body: [
        "The Provider processes the data only on documented instructions from the Customer, including with regard to transfers to a third country, unless required to do so by Union law or Austrian law. In that case it informs the Customer of that legal requirement before processing, unless that law prohibits such information.",
        "Instructions are this DPA, the {terms} and the Customer’s settings and actions in NovaDash, such as connecting a marketplace or carrier, creating a label or deleting data. The Customer gives further instructions in text form to info@novadash.eu.",
        "If the Provider considers that an instruction infringes the GDPR or other data protection provisions, it informs the Customer without undue delay.",
      ],
    },
    {
      title: "Confidentiality",
      body: [
        "The Provider grants access to the data only to persons who need it to provide NovaDash and who have committed themselves to confidentiality or are under a statutory obligation of confidentiality. It observes data secrecy under § 6 of the Austrian Data Protection Act (DSG).",
      ],
    },
    {
      title: "Technical and organisational measures",
      body: [
        "The Provider takes the measures required under Art. 32 GDPR. They currently include:",
        [
          "Operation on servers in a data centre in Helsinki, Finland (EU)",
          "Encryption of buyers’ name, street, email address and phone number and of credentials for marketplaces and carriers with AES-256-GCM",
          "Encryption of all connections with TLS 1.2 or 1.3, including between application and database",
          "Mandatory two-factor authentication for all accounts; passwords only as a non-reversible hash",
          "Strict separation of customers: each customer sees only its own data; roles with graded permissions within a customer account",
          "Logging of every access to buyer data; names, addresses, email addresses and passwords are masked in operational logs before they are written",
          "Daily encrypted backups on separate storage in the EU, retained for 14 days",
          "Automatic deletion of buyers’ name, address and contact details 30 days after delivery",
        ],
        "The Provider may adapt the measures to the state of the art provided the level of protection is not reduced.",
      ],
    },
    {
      title: "Sub-processors",
      body: [
        "The Customer gives general authorisation to engage sub-processors. Those currently engaged are listed in section 14. The Provider only engages carriers and fulfilment warehouses if the Customer connects them in NovaDash.",
        "The Provider informs the Customer at least four weeks before a new sub-processor receives data or an existing one is replaced, by email or in NovaDash under “News”. The Customer may object to the change within this period on important data protection grounds. If the parties do not agree, either party may terminate the contract as of the date of the change.",
        "The Provider contractually binds each sub-processor to the data protection obligations of this DPA (Art. 28(4) GDPR). If a sub-processor fails to fulfil its obligations, the Provider remains liable to the Customer for the performance of those obligations.",
        "Data is only transferred to a country outside the EU or the EEA if the conditions of Art. 44 to 49 GDPR are met; the respective basis is stated in section 14.",
      ],
    },
    {
      title: "Assistance with data subject requests",
      body: [
        "The Provider assists the Customer with appropriate technical and organisational measures in responding to requests from data subjects for access, rectification, erasure, restriction of processing, data portability and objection.",
        "In NovaDash the Customer can view and export the data of its orders. In addition, on instruction the Provider compiles, corrects, deletes or restricts the data stored about a person in time for the Customer to meet the deadline of Art. 12(3) GDPR.",
        "If a data subject contacts the Provider directly, it forwards the request to the Customer without undue delay and does not answer it itself unless the Customer instructs it to do so.",
      ],
    },
    {
      title: "Security and notification of personal data breaches",
      body: [
        "The Provider assists the Customer in ensuring compliance with the obligations under Art. 32 to 36 GDPR, in particular with a data protection impact assessment and a prior consultation of the supervisory authority, and provides the information required for this.",
        "If the Provider becomes aware of a personal data breach affecting the Customer’s data, it notifies the Customer without undue delay and at the latest within 24 hours by email to the address stored in the customer account. The notification contains, as far as known, the nature of the breach, the categories and approximate number of data subjects and records concerned, the likely consequences, the measures taken or proposed and a contact point. Missing information is provided as soon as it is available.",
        "The Provider takes immediate measures to contain the breach and mitigate its consequences. Notifications to the supervisory authority and to data subjects are the Customer’s responsibility; the Provider assists. If a breach concerns data from Amazon, the Provider additionally reports it to Amazon as Amazon requires.",
      ],
    },
    {
      title: "Deletion and return",
      body: [
        "During the term of the contract, including read-only mode after a subscription ends, the Customer can export its data at any time. After the contract ends, the Provider deletes all personal data processed on the Customer’s behalf within 30 days; the same applies to the data of a marketplace the Customer disconnects. The data disappears from backups when they expire after 14 days.",
        "Invoices that NovaDash created in the Customer’s name are kept by the Provider on the Customer’s instruction until the end of the statutory retention period applicable to the Customer (Austria 7, Germany 8, otherwise 10 years from the end of the year of issue) and deleted afterwards. If the Customer requests their earlier deletion after exporting them, the Provider deletes them within 30 days. Any further storage is only permitted where Union law or Austrian law requires it.",
        "On request the Provider confirms the deletion in text form.",
      ],
    },
    {
      title: "Evidence and audits",
      body: [
        "On request the Provider makes available to the Customer all information necessary to demonstrate compliance with this DPA, in particular a current description of the technical and organisational measures.",
        "The Customer or an auditor mandated by it and bound to confidentiality may verify compliance, including through inspections. Audits are announced with reasonable notice, usually two weeks, take place during normal business hours and must not impair operations or the confidentiality of other customers’ data. For the data centres of sub-processors, their own evidence is sufficient. Each party bears its own costs.",
      ],
    },
    {
      title: "Liability and final provisions",
      body: [
        "Liability is governed by Art. 82 GDPR; otherwise the liability rules of the {terms} apply.",
        "The Provider announces changes to this DPA like changes to the terms at least four weeks before they take effect; the Customer may object. Austrian law applies. Should any provision be invalid, the remainder of this DPA remains effective.",
      ],
    },
    {
      title: "Annex: sub-processors (as of 21 December 2026)",
      body: [
        "Sub-processors receiving data processed on the Customer’s behalf (provider – purpose and data – seat or place of processing):",
        [
          "Hetzner Online GmbH – hosting of application, database and backups; all data, buyer data encrypted – data centre Helsinki, Finland (EU); backups in the EU",
          "Sendcloud B.V. – shipping and return labels, if connected by the Customer; name, address, email address, phone number, shipment data – Netherlands (EU)",
          "SendDrop GmbH – shipping labels, if connected by the Customer; name, address, shipment data – Germany (EU)",
          "DHL Paket GmbH / Deutsche Post AG – shipping labels and tracking, if connected by the Customer; recipient data on the label, tracking numbers – Germany (EU)",
          "GLS – shipping labels and tracking, if connected by the Customer; recipient data on the label, tracking numbers – Netherlands / Germany (EU)",
          "LogoiX GmbH – fulfilment (warehousing, picking, shipping), if used by the Customer; name, address, order lines – Germany (EU)",
          "Vastar Singapore Technology Pte. Ltd. (17TRACK) – shipment tracking; only tracking number, carrier and an internal reference, no names or addresses – seat Singapore, processing on servers in the USA; basis: EU Standard Contractual Clauses",
          "Functional Software, Inc. (Sentry) – error monitoring; technical error data without buyer data, names, addresses and email addresses are masked before sending – seat USA, data storage in the EU region",
          "Better Stack – availability monitoring and operational logs; application logs without names, addresses and email addresses, server logs with IP addresses – EU",
          "helloly GmbH – sending the application’s emails and mailboxes; content of the emails, for example return labels with name and address to buyers or the link to the invoice portal – Austria (EU)",
          "Cloudflare, Inc. – security check (Turnstile) in the invoice portal for the search without a link, if the Customer uses the invoice portal; technical connection and browser data of visitors, including the IP address, no order or invoice data – USA; basis: EU-U.S. Data Privacy Framework and EU Standard Contractual Clauses",
          "Telegram Messenger Inc. – warehouse notifications to the Customer’s Telegram chat, only if the Customer turns them on; item numbers, stock levels, on errors order number and the warehouse’s error message – seat British Virgin Islands; data of EEA users in data centres in the Netherlands",
        ],
        "Marketplaces and shop systems (Amazon, eBay, Etsy, Shopify, Shopware, WooCommerce, Ecwid) are not sub-processors: they are the source of the data and receive feedback on shipping, returns and stock under their own responsibility.",
        "For information: the following providers receive no data processed on the Customer’s behalf, only sign-in or billing data of the Customer for which the Provider is itself responsible (see {privacy}):",
        [
          "Cloudflare, Inc. – security check at registration and sign-in of the Customer’s users; technical connection data of the person signing in, no order or buyer data – USA; basis: EU-U.S. Data Privacy Framework and EU Standard Contractual Clauses",
          "Stripe (Stripe Managed Payments) and Link (Sold through Link, LLC) – billing of the NovaDash subscription; customer number, subscription identifiers and one billing email, no order or buyer data – Ireland / USA; basis: EU-U.S. Data Privacy Framework and EU Standard Contractual Clauses",
          "Google Ireland Limited, Microsoft Ireland Operations Limited, Meta Platforms Ireland Limited – measuring the success of ads, only with consent at registration; the click identifier of the ad through which the Customer registered, no order or buyer data – Ireland, groups in the USA; own or, for Meta, joint responsibility, not sub-processors",
        ],
      ],
    },
  ],
};

export const legalContent = {
  de: {
    privacy: privacyDe,
    terms: termsDe,
    avv: avvDe,
    labels: {
      imprint: "Impressum",
      privacy: "Datenschutzerklärung",
      terms: "AGB",
      avv: "Auftragsverarbeitungsvertrag",
    },
  },
  en: {
    privacy: privacyEn,
    terms: termsEn,
    avv: avvEn,
    labels: {
      imprint: "imprint",
      privacy: "privacy policy",
      terms: "terms and conditions",
      avv: "data processing agreement",
    },
  },
};
