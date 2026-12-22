'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Globe } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

type Lang = 'es' | 'en' | 'pt';

const NAV: Record<Lang, { label: string; href: string }[]> = {
  es: [
    { label: 'Inicio', href: '/es' },
    { label: 'Coberturas', href: '/es#coberturas-destacadas' },
    { label: 'Blog', href: '/es/blog' },
    { label: 'FAQ', href: '/es#faq' },
    { label: 'Contacto', href: '/es#contacto' },
  ],
  en: [
    { label: 'Home', href: '/en' },
    { label: 'Coverage', href: '/en#coberturas-destacadas' },
    { label: 'Blog', href: '/en/blog' },
    { label: 'FAQ', href: '/en#faq' },
    { label: 'Contact', href: '/en#contacto' },
  ],
  pt: [
    { label: 'Início', href: '/pt' },
    { label: 'Coberturas', href: '/pt#coberturas-destacadas' },
    { label: 'Blog', href: '/pt/blog' },
    { label: 'FAQ', href: '/pt#faq' },
    { label: 'Contato', href: '/pt#contacto' },
  ],
};

export default function BlogHeader({ lang }: { lang: Lang }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = NAV[lang] ?? NAV.es;
  const pathname = usePathname();
  const ctaLabel = { es: 'Cotizar Ahora', en: 'Get a Quote', pt: 'Cotar Agora' }[lang] ?? 'Cotizar Ahora';
  const menuLabel = { es: 'Menú', en: 'Menu', pt: 'Menu' }[lang] ?? 'Menú';
  const langLabel = { es: 'Idioma', en: 'Language', pt: 'Idioma' }[lang] ?? 'Idioma';
  const closeLabel = { es: 'Cerrar menú', en: 'Close menu', pt: 'Fechar menu' }[lang] ?? 'Cerrar menú';
  const openLabel = { es: 'Abrir menú', en: 'Open menu', pt: 'Abrir menu' }[lang] ?? 'Abrir menú';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-sm'
            : 'bg-white border-b border-stone-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <Link href={`/${lang}`} className="shrink-0">
              <img
                src="/logo.png"
                alt="Maria Fernanda Insurance Consulting"
                className="h-9 w-auto"
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {links.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-xl transition-all duration-200 ${
                    label === 'Blog'
                      ? 'text-navy-500 bg-navy-50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* CTA + Lang + hamburger */}
            <div className="flex items-center gap-2">
              <div className="hidden lg:block"><LanguageSwitcher scrolled={true} /></div>
              <Link
                href={`/${lang}#cotizador`}
                className="hidden lg:flex items-center gap-2 px-4 py-2 text-[13px] font-bold rounded-xl bg-navy-500 text-white hover:bg-navy-600 transition-all active:scale-95"
              >
                {ctaLabel}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              {/* Hamburger */}
              <button
                className="lg:hidden flex flex-col gap-[5px] p-3 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl hover:bg-slate-100 transition-all duration-200"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? closeLabel : openLabel}
                aria-expanded={mobileOpen}
              >
                <span className={`block w-5 h-[2px] rounded-full bg-navy-800 transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`block w-5 h-[2px] rounded-full bg-navy-800 transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-0' : ''}`} />
                <span className={`block w-5 h-[2px] rounded-full bg-navy-800 transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu - drawer overlay (MUST be outside <header> to avoid stacking context issues) */}
      <div className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${mobileOpen ? 'visible' : 'invisible pointer-events-none'}`}>
        <div
          className={`absolute inset-0 bg-navy-800/60 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMobileOpen(false)}
        />
        <div className={`absolute top-0 right-0 h-full w-[300px] max-w-[85vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between px-6 h-14 border-b border-slate-100/80">
            <span className="font-sans font-bold text-navy-800 text-sm tracking-tight">{menuLabel}</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-navy-800 hover:bg-slate-50 transition-all"
              aria-label={closeLabel}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          {/* Language switcher */}
          <div className="flex items-center gap-3 mx-4 mt-4 px-4 py-2.5 rounded-xl bg-slate-50">
            <Globe className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-500">{langLabel}</span>
            <div className="ml-auto flex items-center gap-1.5">
              {(['es', 'en', 'pt'] as const).map((l) => {
                const href = pathname.replace(/^\/(es|en|pt)/, `/${l}`);
                return (
                  <a
                    key={l}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${lang === l ? 'bg-white text-navy-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >{l.toUpperCase()}</a>
                );
              })}
            </div>
          </div>
          <nav className="flex flex-col px-4 py-4 gap-0.5 flex-1">
            {links.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 px-4 rounded-xl text-[15px] font-medium text-slate-700 hover:text-navy-800 hover:bg-navy-50 transition-all active:scale-[0.98]"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="px-5 pb-8 pt-2 border-t border-slate-100/80">
            <Link
              href={`/${lang}#cotizador`}
              onClick={() => setMobileOpen(false)}
              className="w-full py-3.5 rounded-xl bg-navy-500 text-white text-sm font-bold text-center flex items-center justify-center gap-2 hover:bg-navy-600 transition-all active:scale-[0.98] shadow-lg shadow-navy-500/20"
            >
              {ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
