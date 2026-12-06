import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { getDesign, getTheme } from "./theme";
import { normalizePath } from "./seo/site";
import "./theme";
import "./fonts";
import "./index.css";

// Every address is delivered as finished HTML (scripts/prerender.mjs), rendered
// in the default look: design "b", dark, German. React takes that HTML over
// ("hydrates") when it matches what this visitor will see. Otherwise (another
// remembered design or theme, or nginx served a file for a different address)
// React draws the page from scratch; the visitor sees the same as before
// pre-rendering existed.
const container = document.getElementById("root")!;
const prerenderedFor = container.dataset.prerendered;
const matches =
  prerenderedFor !== undefined &&
  prerenderedFor === normalizePath(window.location.pathname) &&
  getDesign() === "b" &&
  getTheme() === "dark";

if (matches) {
  hydrateRoot(container, <App />);
} else {
  container.textContent = "";
  createRoot(container).render(<App />);
}
