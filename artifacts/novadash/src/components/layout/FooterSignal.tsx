import { useI18n } from '@/i18n';
import { localizedPath } from '@/i18n/english-paths';
import { Link } from 'wouter';
import { SignalWordmark } from './HeaderSignal';

// "Signal" design footer: warm-black strip, wordmark left, links right.
export function FooterSignal() {
  const { lang, t } = useI18n();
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
  return (
    <footer className="bg-[var(--sig-black)] text-[#BDB8AC]">
      <div className="mx-auto max-w-[1200px] px-6 py-7 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm">
        <span className="flex-1 min-w-[160px]"><SignalWordmark size={18} /></span>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="hover:text-[#F4F1EA] transition-colors">{l.label}</Link>
        ))}
      </div>
    </footer>
  );
}
