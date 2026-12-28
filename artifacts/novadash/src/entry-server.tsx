// Build-time entry: renders one route to HTML for scripts/prerender.mjs.
// Never shipped to the browser.
import { renderToString } from "react-dom/server";
import App from "./App";

export function render(path: string): string {
  return renderToString(<App ssrPath={path} />);
}

export {
  PAGES,
  NOT_FOUND_PAGE,
  headTags,
  htmlLang,
  robotsTxt,
  sitemapXml,
  llmsTxt,
} from "./seo/site";
