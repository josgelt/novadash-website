import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { getDesign, getTheme } from "./theme";
import { normalizePath } from "./seo/site";
import { SIGNUP_BASE_URL, SIGNUP_URL } from "./lib/signup";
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
  // A visitor from an ad has a click ID in the address, which belongs on the
  // sign-up links (lib/signup.ts). The finished HTML carries the plain links,
  // and hydrating never changes an attribute that differs, so the click ID
  // would be lost. Set the links first; then the HTML matches what React draws.
  if (SIGNUP_URL !== SIGNUP_BASE_URL) {
    for (const link of container.querySelectorAll("a")) {
      if (link.getAttribute("href") === SIGNUP_BASE_URL) link.setAttribute("href", SIGNUP_URL);
    }
  }
  hydrateRoot(container, <App />);
} else {
  container.textContent = "";
  createRoot(container).render(<App />);
}
