import React from 'react';
import { SIGNUP_URL } from "@/lib/signup";
import { useI18n } from '@/i18n';
import { Link, useLocation } from 'wouter';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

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

        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <div className="hidden lg:flex items-center gap-2 text-xs">
            {langButton('de', t('nav.languageDe'))}
            <span className="text-white/20" aria-hidden="true">|</span>
            {langButton('en', t('nav.languageEn'))}
          </div>
          {/* On phones with the short label; hidden only below 380px, where it would push the menu button off screen. The wrapper span does the hiding: the button class sets display itself and beats Tailwind hidden classes. */}
          <span className="hidden min-[380px]:inline-flex">
            <a href={SIGNUP_URL} className="nd-signal-btn px-2.5 py-2 text-[13px] sm:px-3.5 sm:py-2.5 sm:text-[14px] lg:px-5 lg:py-3 lg:text-[15px] whitespace-nowrap">
              <span className="lg:hidden">{t('nav.signupShort')}</span>
              <span className="hidden lg:inline">{t('nav.signup')}</span>
            </a>
          </span>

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
              <a href={SIGNUP_URL} onClick={() => setMobileOpen(false)} className="nd-signal-btn px-6 py-3">
                {t('nav.signup')}
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
