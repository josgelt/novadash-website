// Pages that have an English address of their own, next to the German one.
// Every other page has one address and changes language with the DE/EN buttons.
//
// Added 2026-12-28 for the privacy policy and the data processing agreement:
// partners (for example a marketplace reviewing the application) need a link
// that opens the English text directly, without clicking a language button.
// The German addresses keep working unchanged, including their DE/EN buttons.
//
// The imprint has no English address on purpose: it carries the operator's
// name, and nginx sends its "noindex" header only for the German legal paths
// (docs/runbook-vorrendern-nginx.md).
//
// A new entry also needs a route in src/App.tsx and a line in PAGES
// (src/seo/site.ts); the build fails if the route is missing.
import type { Language } from "./index";

export const ENGLISH_PATHS: Record<string, string> = {
  "/datenschutz": "/en/privacy",
  "/avv": "/en/dpa",
};

const GERMAN_PATHS: Record<string, string> = Object.fromEntries(
  Object.entries(ENGLISH_PATHS).map(([german, english]) => [english, german]),
);

function clean(path: string): string {
  const p = path.split(/[?#]/)[0].replace(/\/+$/, "");
  return p === "" ? "/" : p;
}

/** The English address of a German page, if it has one. */
export function englishPathOf(path: string): string | undefined {
  return ENGLISH_PATHS[clean(path)];
}

/** The German address behind an English one; undefined for every other path. */
export function germanPathOf(path: string): string | undefined {
  return GERMAN_PATHS[clean(path)];
}

/** Link target for the current language: the English address where one exists. */
export function localizedPath(germanPath: string, lang: Language): string {
  return lang === "en" ? ENGLISH_PATHS[germanPath] ?? germanPath : germanPath;
}
