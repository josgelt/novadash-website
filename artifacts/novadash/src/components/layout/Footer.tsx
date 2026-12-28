import { useI18n } from '@/i18n';
import { localizedPath } from '@/i18n/english-paths';
import { Link } from 'wouter';

// Design B: a row of guide links (the pages people search for), then one
// hairline row with the brand line left and the site links right.
export function Footer() {
  const { lang, t } = useI18n();
  const guides = [
    { href: "/versandetiketten-drucken", label: t('footer.guideLabels') },
    { href: "/sendungsnummern-uebertragen", label: t('footer.guideTracking') },
    { href: "/retourenportal", label: t('footer.returnsPortal') },
    { href: "/billbee-alternative", label: t('footer.billbee') },
  ];
  const links = [
    { href: "/funktionen", label: t('nav.features') },
    { href: "/preise", label: t('nav.pricing') },
    { href: "/ueber-uns", label: t('nav.about') },
    { href: "/kontakt", label: t('nav.contact') },
    { href: "/status", label: t('footer.status') },
    { href: "/impressum", label: t('footer.imprint') },
    { href: localizedPath("/datenschutz", lang), label: t('footer.privacy') },
    { href: "/agb", label: t('footer.terms') },
    { href: localizedPath("/avv", lang), label: t('footer.avv') },
  ];
  const linkClass = "hover:text-[var(--color-text)] transition-colors";

  return (
    <footer className="border-t border-[var(--color-border)]">
      <nav aria-label={t('footer.guides')} className="mx-auto max-w-[1200px] px-6 pt-7 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[var(--color-text-muted)]">
        <span className="nd-mono text-xs leading-5 tracking-[0.06em] uppercase text-[var(--color-faint)]">{t('footer.guides')}</span>
        {guides.map((l) => (
          <Link key={l.href} href={l.href} className={linkClass}>{l.label}</Link>
        ))}
      </nav>
      <div className="mx-auto max-w-[1200px] px-6 py-7 flex flex-wrap gap-x-7 gap-y-4 text-sm text-[var(--color-faint)]">
        <span className="flex-1 min-w-[260px]">
          &copy; {new Date().getFullYear()}{" "}
          <Link href="/" className={linkClass}>{t('footer.tagline')}</Link>
        </span>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={linkClass}>
            {l.label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
