import { RichText } from "./RichText";

export interface FaqItem {
  /** The question, used as heading. */
  q: string;
  /** Direct answer in one or two sentences; also goes into the FAQPage structured data. */
  a: string;
  /** Further paragraphs below the direct answer. */
  more?: string[];
  table?: { head: string[]; rows: string[][] };
}

export function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-lg border border-[var(--color-border)]">
      <table className="w-full border-collapse text-[15px]">
        <thead>
          <tr className="bg-[var(--color-surface)] text-left">
            {head.map((h) => (
              <th key={h} scope="col" className="nd-mono px-4 py-3 text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--color-faint)]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-[var(--color-border)] align-top">
              {row.map((cell, i) => (
                i === 0
                  ? <th key={i} scope="row" className="px-4 py-3 text-left font-semibold"><RichText text={cell} /></th>
                  : <td key={i} className="px-4 py-3 text-[var(--color-text-muted)]"><RichText text={cell} /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Questions as headings with the answer directly below: the form search
// engines and AI assistants quote from.
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="grid gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-xl overflow-hidden">
      {items.map((item) => (
        <article key={item.q} className="bg-[var(--color-bg)] px-6 md:px-8 pt-7 pb-8">
          <h3 className="mb-3 text-[20px] md:text-[22px] leading-snug tracking-[-0.015em] font-semibold">{item.q}</h3>
          <p className="max-w-[760px] text-[16px] leading-relaxed text-[var(--color-text)]"><RichText text={item.a} /></p>
          {item.more?.map((p) => (
            <p key={p} className="mt-3 max-w-[760px] text-[15px] leading-relaxed text-[var(--color-text-muted)]"><RichText text={p} /></p>
          ))}
          {item.table && <DataTable head={item.table.head} rows={item.table.rows} />}
        </article>
      ))}
    </div>
  );
}
