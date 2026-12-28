// Writes one finished HTML file per route into dist/public, plus 404.html,
// robots.txt, sitemap.xml and llms.txt. Runs after the client build and the
// SSR build of src/entry-server.tsx (see "build" in package.json).
//
// Why: the website is a React app. Without this step every address returns the
// same empty page (<div id="root"></div>) and search engines, AI crawlers and
// ad reviewers see no text, no title and no description.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(here, "..");
const publicDir = path.join(appDir, "dist", "public");
const serverEntry = path.join(appDir, "dist", "server", "entry-server.js");

const ssr = await import(pathToFileURL(serverEntry).href);
const template = await fs.readFile(path.join(publicDir, "index.html"), "utf8");

if (!template.includes('<div id="root"></div>') || !/<title>[^<]*<\/title>/.test(template)) {
  throw new Error("prerender: index.html no longer has <title> and an empty #root");
}
// English addresses (src/i18n/english-paths.ts) get <html lang="en">.
if (!template.includes('<html lang="de">')) {
  throw new Error('prerender: index.html no longer starts with <html lang="de">');
}

// The not-found page renders this heading; a route that shows it is broken.
const notFoundMarker = ssr.render("/__prerender-probe__");

function pageHtml(page) {
  const body = ssr.render(page.path);
  if (page !== ssr.NOT_FOUND_PAGE && body === notFoundMarker) {
    throw new Error(`prerender: route ${page.path} renders the not-found page`);
  }
  return template
    .replace('<html lang="de">', `<html lang="${ssr.htmlLang(page)}">`)
    .replace(/<title>[^<]*<\/title>/, ssr.headTags(page))
    .replace(
      '<div id="root"></div>',
      `<div id="root" data-prerendered="${page.path}">${body}</div>`,
    );
}

function fileFor(pagePath) {
  return pagePath === "/"
    ? path.join(publicDir, "index.html")
    : path.join(publicDir, ...pagePath.slice(1).split("/"), "index.html");
}

for (const page of ssr.PAGES) {
  const file = fileFor(page.path);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, pageHtml(page));
  console.log(`prerender: ${page.path} -> ${path.relative(publicDir, file)}`);
}

await fs.writeFile(path.join(publicDir, "404.html"), pageHtml(ssr.NOT_FOUND_PAGE));
await fs.writeFile(path.join(publicDir, "robots.txt"), ssr.robotsTxt());
await fs.writeFile(path.join(publicDir, "sitemap.xml"), ssr.sitemapXml());
await fs.writeFile(path.join(publicDir, "llms.txt"), ssr.llmsTxt());
console.log("prerender: 404.html, robots.txt, sitemap.xml, llms.txt");

// The SSR bundle is only a build tool; keep it out of the web root.
await fs.rm(path.join(appDir, "dist", "server"), { recursive: true, force: true });
