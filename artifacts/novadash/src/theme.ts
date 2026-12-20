// Design B: dark by default; a remembered choice wins. The previous ("classic")
// design stays selectable — html[data-design="classic"] switches tokens, and
// Layout/Home render the classic components. "signal" is the third design
// (warm black, off-white, one yellow).
import { useEffect, useState } from "react";

export type Theme = "dark" | "light";
export type Design = "b" | "classic" | "signal";

const EVENT = "nd-design-change";

export function getTheme(): Theme {
  try { return localStorage.getItem("nd-theme") === "light" ? "light" : "dark"; } catch { return "dark"; }
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("nd-theme", theme); } catch { /* private mode */ }
}

export function getDesign(): Design {
  try {
    const v = localStorage.getItem("nd-design");
    return v === "classic" || v === "signal" ? v : "b";
  } catch { return "b"; }
}

export function setDesign(design: Design) {
  document.documentElement.dataset.design = design;
  try { localStorage.setItem("nd-design", design); } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVENT));
}

export function useDesign(): Design {
  const [design, setState] = useState<Design>(() => getDesign());
  useEffect(() => {
    const onChange = () => setState(getDesign());
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);
  return design;
}

// The design menu is no longer shown to visitors (2026-12-06, paid ads): every
// new visitor sees the default design. ?design=signal|classic|b still switches
// for internal previews and is remembered like the old menu choice.
// Skipped during build-time pre-rendering (no window there).
if (typeof window !== "undefined") {
try {
  const fromUrl = new URLSearchParams(window.location.search).get("design");
  if (fromUrl === "b" || fromUrl === "classic" || fromUrl === "signal") localStorage.setItem("nd-design", fromUrl);
} catch { /* private mode */ }

document.documentElement.dataset.theme = getTheme();
document.documentElement.dataset.design = getDesign();
}
