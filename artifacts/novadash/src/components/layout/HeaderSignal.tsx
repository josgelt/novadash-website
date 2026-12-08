import React from 'react';
import { useI18n } from '@/i18n';
import { Link, useLocation } from 'wouter';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { DesignSwitch } from '@/components/DesignSwitch';

// "Signal" design: warm-black bar, yellow underline on the active link, yellow CTA.
export function SignalWordmark({ size = 24 }: { size?: number }) {
  return (
    <Link href="/" aria-label="NovaDash" className="nd-signal-display font-extrabold tracking-[-0.03em] text-[#F4F1EA] no-underline" style={{ fontSize: size }}>
      NovaDash<span className="text-[var(--sig-yellow)]">.</span>
    </Link>
  );
}

export function HeaderSignal() {
  const { lang, setLang, t } = useI18n();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: lang === 'de' ? 'Start' : 'Home' },
    { href: "/funktionen", label: t('nav.features') },
    { href: "/preise", label: t('nav.pricing') },
    { href: "/kontakt", label: t('nav.contact') },
  ];

  const langButton = (code: 'de' | 'en', label: string) => (
    <button
      onClick={() => setLang(code)}
      aria-label={label}
      aria-pressed={lang === code}
      className={lang === code ? "text-[#F4F1EA] font-semibold" : "text-[#9B968A] hover:text-[#F4F1EA] transition-colors"}
    >
      {code.toUpperCase()}
    </button>
  );

  return (
    <header className="fixed top-0 w-full z-50 bg-[var(--sig-black)] border-b border-white/5">
      <div className="mx-auto max-w-[1200px] px-6 py-4 flex items-center gap-6">
        <SignalWordmark />

        <nav aria-label="Hauptnavigation" className="hidden lg:flex flex-1 justify-center items-center gap-8 text-[15px]">
          {navLinks.map((link) => {
            const active = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={active
                  ? "text-[#F4F1EA] font-semibold border-b-2 border-[var(--sig-yellow)] pb-1.5"
                  : "text-[#BDB8AC] hover:text-[#F4F1EA] transition-colors pb-1.5 border-b-2 border-transparent"}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 text-xs">
            {langButton('de', t('nav.languageDe'))}
            <span className="text-white/20" aria-hidden="true">|</span>
            {langButton('en', t('nav.languageEn'))}
          </div>
          {/* Desktop only; below lg both live in the menu. The wrapper does the hiding:
              `hidden` on the items themselves loses to the switch's own inline-flex and to
              the unlayered .nd-signal-btn rule, which pushed the menu button off phone screens. */}
          <div className="hidden lg:flex items-center gap-4">
            <DesignSwitch className="text-[#BDB8AC]" />
            <Link href="/early-access" className="nd-signal-btn px-5 py-3 text-[15px]">
              {t('nav.earlyAccess')}
            </Link>
          </div>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-[#F4F1EA]"
                aria-label={mobileOpen ? t('nav.close') : t('nav.menu')}
              >
                <Menu size={22} />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-[var(--sig-black)] text-[#F4F1EA] border-l border-white/10 flex flex-col gap-6">
              <nav className="flex flex-col gap-1 mt-8 text-base">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2 ${location === link.href ? 'text-[#F4F1EA] font-semibold' : 'text-[#BDB8AC]'}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center gap-3 text-sm border-t border-white/10 pt-6">
                {langButton('de', t('nav.languageDe'))}
                {langButton('en', t('nav.languageEn'))}
              </div>
              <DesignSwitch className="text-[#BDB8AC]" />
              <Link href="/early-access" onClick={() => setMobileOpen(false)} className="nd-signal-btn px-6 py-3">
                {t('nav.earlyAccess')}
              </Link>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
