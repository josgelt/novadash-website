# Runbook: Vorab-gerenderte Seiten ausliefern (nginx, www.novadash.eu)

Stand 2026-12-06. Gehört zum Zweig `claude/seo-vorrendern` (Bauplan „Sichtbarkeit Google, Bing, KI“, Stufe 1, im SaaS-Repo `docs/bauplan-sichtbarkeit-google-bing-ki.md`).

**STOP-Gate:** Serveränderung. Nur mit Josefs ausdrücklicher Freigabe, und **nicht vor dem 14.12.2026**: Dem Pentester ist zugesagt, dass bis 13.12. an Server, nginx, Firewall und DNS nichts geändert wird.

## Worum es geht

Der Website-Build legt jetzt für jede Adresse eine fertige HTML-Datei ab (`dist/public/preise/index.html` usw.), dazu `404.html`, `robots.txt`, `sitemap.xml` und `llms.txt`.

nginx muss diese Dateien auch ausliefern. Heute gilt im www-Block `try_files $uri /index.html;`. Das heißt: Gibt es die Datei genau unter diesem Namen, kommt sie, sonst immer die Startseite.

- `robots.txt`, `sitemap.xml`, `llms.txt` kommen damit schon heute richtig an, ohne Änderung (echte Dateien unter genau diesem Namen).
- `/preise`, `/funktionen` usw. bekämen aber die **Startseite** mit deren Titel und kanonischer Adresse „/“. Besucher merken nichts (die App zeichnet die richtige Seite), Roboter ohne JavaScript sehen aber Startseiten-Text unter `/preise`.
- Unbekannte Adressen antworten mit „200 OK“ statt „404 nicht gefunden“.

**Deshalb: Website-Deploy und diese nginx-Änderung im selben Schritt ausrollen.**

## Die Änderung (vier Zeilen im www-Block)

| Vorher | Nachher | Wozu |
|---|---|---|
| `index index.html;` | dahinter neu: `error_page 404 /404.html;` | echte Fehlerseite mit Status 404 |
| `location ~ ^/(impressum\|datenschutz\|agb)/?$ {` | `location ~ ^/(impressum\|datenschutz\|agb\|avv)/?$ {` | AVV bekommt wie die anderen Rechtstexte `X-Robots-Tag: noindex` |
| `try_files /index.html =404;` (Rechtstexte) | `try_files /$1/index.html =404;` | Rechtstexte bekommen ihre eigene Datei statt der Startseite |
| `try_files $uri /index.html;` | `try_files $uri $uri/index.html =404;` | `/preise` → `preise/index.html`; Unbekanntes → 404 |

Jede der vier Ausgangszeilen kommt in `/etc/nginx/sites-available/novadash` genau einmal vor (geprüft 2026-12-06, nur lesend).

## Befehle (App-Server, `ssh josef@100.88.53.117`)

Reihenfolge: erst der Website-Deploy (die Dateien müssen da sein), dann nginx.

```bash
# 1. Website ausrollen (Zweig muss vorher in replit-agent gemergt sein)
sudo -i /usr/local/bin/deploy-website.sh
ls /var/www/novadash-website/artifacts/novadash/dist/public/{404.html,preise/index.html,robots.txt,sitemap.xml}

# 2. Sicherung
sudo cp /etc/nginx/sites-available/novadash /root/nginx-novadash.backup-$(date +%Y-%m-%d)-vorrendern

# 3. Die vier Zeilen ändern
sudo sed -i \
  -e 's#^\(\s*\)index index.html;$#\1index index.html;\n\1error_page 404 /404.html;#' \
  -e 's#location ~ ^/(impressum|datenschutz|agb)/?\$ {#location ~ ^/(impressum|datenschutz|agb|avv)/?$ {#' \
  -e 's#try_files /index.html =404;#try_files /$1/index.html =404;#' \
  -e 's#try_files \$uri /index.html;#try_files $uri $uri/index.html =404;#' \
  /etc/nginx/sites-available/novadash

# 4. Kontrolle: Unterschied zur Sicherung zeigen, Syntax prüfen, erst dann neu laden
sudo diff /root/nginx-novadash.backup-$(date +%Y-%m-%d)-vorrendern /etc/nginx/sites-available/novadash
sudo nginx -t && sudo systemctl reload nginx
```

Erwarteter `diff`: genau vier geänderte bzw. neue Zeilen, alle im Block `server_name www.novadash.eu`.

## Prüfung danach

```bash
for p in / /funktionen /preise /ueber-uns /kontakt /versandetiketten-drucken /sendungsnummern-uebertragen /retourenportal /billbee-alternative /impressum /avv /gibtsnicht; do
  printf '%-12s ' "$p"
  curl -s -o /tmp/p -w '%{http_code} ' "https://www.novadash.eu$p"
  grep -o '<title>[^<]*' /tmp/p | sed 's/<title>//'
done
curl -sI https://www.novadash.eu/avv | grep -i x-robots
curl -s https://www.novadash.eu/robots.txt | head -3
curl -s https://www.novadash.eu/sitemap.xml | grep -c '<loc>'
curl -s https://www.novadash.eu/googled6692eef5c6005ac.html
```

Soll: jede Seite `200` mit eigenem Titel, `/gibtsnicht` → `404` „Seite nicht gefunden“, `/avv` mit `X-Robots-Tag: noindex, follow`, robots.txt beginnt mit dem Kommentar, Sitemap hat 9 Einträge (seit 2026-12-13: vier Ratgeber- und Vergleichsseiten dazu), die Google-Datei antwortet mit `google-site-verification: googled6692eef5c6005ac.html`.

## Zurück

```bash
sudo cp /root/nginx-novadash.backup-<DATUM>-vorrendern /etc/nginx/sites-available/novadash
sudo nginx -t && sudo systemctl reload nginx
```

Die vorab gerenderten Dateien stören die alte Regel nicht: Die App erkennt, dass die gelieferte Datei zu einer anderen Adresse gehört, und zeichnet die richtige Seite (lokal geprüft).

## Danach (Bauplan Stufe 3)

Die Property `https://www.novadash.eu/` ist in der Google Search Console seit 2026-12-13 angelegt, aber noch unbestätigt. Der Besitznachweis ist die Datei `artifacts/novadash/public/googled6692eef5c6005ac.html`; sie geht mit dem Website-Deploy live und darf danach nicht gelöscht werden. Nach dem Deploy: in der Search Console „Bestätigen“ klicken, dann die Sitemap `https://www.novadash.eu/sitemap.xml` einreichen. Bing Webmaster Tools: Übernahme aus der Search Console.

## Englische Adressen der Rechtstexte (seit 2026-12-28)

Die Datenschutzerklärung und der Auftragsverarbeitungsvertrag haben zusätzlich je eine eigene englische Adresse: `/en/privacy` und `/en/dpa` (Zuordnung in `artifacts/novadash/src/i18n/english-paths.ts`). Anlass: Im Antrag bei Amazon steht die Datenschutzerklärung als Nachweis; ein Prüfer soll den englischen Text mit einem Link öffnen können, ohne erst den Sprachumschalter zu finden. `/datenschutz` und `/avv` bleiben unverändert, samt Umschalter DE/EN in der Kopfzeile.

**Am Server ist dafür nichts zu ändern.** Der Build schreibt `en/privacy/index.html` und `en/dpa/index.html`; die allgemeine Regel `location / { try_files $uri $uri/index.html =404; }` liefert sie aus. Beide Seiten tragen `noindex` im Seitenkopf (`<meta name="robots">`) und stehen nicht in der Sitemap.

Den zusätzlichen Antwortkopf `X-Robots-Tag: noindex` bekommen nur die deutschen Rechtstext-Adressen (Regel oben). Für die englischen ist er nicht nötig: Sie enthalten keinen Personennamen, und das Kennzeichen im Seitenkopf reicht Suchmaschinen. Das Impressum hat deshalb bewusst keine englische Adresse.

Prüfung nach einem Deploy:

```bash
for p in /en/privacy /en/privacy/ /en/dpa /datenschutz /avv /en; do
  printf '%-14s ' "$p"
  curl -s -o /tmp/p -w '%{http_code} ' "https://www.novadash.eu$p"
  grep -o '<html lang="[a-z]*">\|<title>[^<]*' /tmp/p | tr '\n' ' '; echo
done
```

Soll: `/en/privacy` und `/en/dpa` `200` mit `<html lang="en">` und englischem Titel, `/datenschutz` und `/avv` `200` mit `<html lang="de">`, `/en` `404`.
