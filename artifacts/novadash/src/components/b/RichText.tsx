import type { ReactNode } from "react";
import { Link } from "wouter";

// Copy strings may carry links as "[label](/path)" or "[label](https://…)".
// Keeping them in the text files lets a sentence link to another page without
// splitting it into pieces. Used for the cross-links between pages.
const LINK_SOURCE = /\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/.source;
const LINK_CLASS = "text-[var(--color-text)] underline decoration-[var(--color-primary)] underline-offset-[3px] hover:text-[var(--color-primary)] transition-colors";

export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = new RegExp(LINK_SOURCE, "g");
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, href] = m;
    out.push(
      href.startsWith("/")
        ? <Link key={m.index} href={href} className={LINK_CLASS}>{label}</Link>
        : <a key={m.index} href={href} className={LINK_CLASS} rel="noopener">{label}</a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** The same string without link markup, for structured data and plain-text files. */
export function plainText(text: string): string {
  return text.replace(new RegExp(LINK_SOURCE, "g"), "$1");
}
