'use client';

import { usePathname } from 'next/navigation';
import { Globe, Check } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

type SupportedLang = 'es' | 'en' | 'pt';

// Mapeo tridireccional: cada URL conocida apunta a su equivalente en es/en/pt
const ROUTE_MAP: Record<string, Record<SupportedLang, string>> = {
  // Home
  '/es':                           { es: '/es',                           en: '/en',                           pt: '/pt' },
  '/en':                           { es: '/es',                           en: '/en',                           pt: '/pt' },
  '/pt':                           { es: '/es',                           en: '/en',                           pt: '/pt' },
  // Mascotas
  '/es/seguros/mascotas':          { es: '/es/seguros/mascotas',          en: '/en/pet-insurance',             pt: '/pt/seguros/mascotas' },
  '/en/pet-insurance':             { es: '/es/seguros/mascotas',          en: '/en/pet-insurance',             pt: '/pt/seguros/mascotas' },
  '/pt/seguros/mascotas':          { es: '/es/seguros/mascotas',          en: '/en/pet-insurance',             pt: '/pt/seguros/mascotas' },
  // Auto
  '/es/seguros/auto':              { es: '/es/seguros/auto',              en: '/en/car-insurance',             pt: '/pt/seguros/auto' },
  '/en/car-insurance':             { es: '/es/seguros/auto',              en: '/en/car-insurance',             pt: '/pt/seguros/auto' },
  '/pt/seguros/auto':              { es: '/es/seguros/auto',              en: '/en/car-insurance',             pt: '/pt/seguros/auto' },
  // Vida
  '/es/seguros/vida':              { es: '/es/seguros/vida',              en: '/en/life-insurance',            pt: '/pt/seguros/vida' },
  '/en/life-insurance':            { es: '/es/seguros/vida',              en: '/en/life-insurance',            pt: '/pt/seguros/vida' },
  '/pt/seguros/vida':              { es: '/es/seguros/vida',              en: '/en/life-insurance',            pt: '/pt/seguros/vida' },
  // Salud
  '/es/seguros/salud':             { es: '/es/seguros/salud',             en: '/en/health-insurance',          pt: '/pt/seguros/salud' },
  '/en/health-insurance':          { es: '/es/seguros/salud',             en: '/en/health-insurance',          pt: '/pt/seguros/salud' },
  '/pt/seguros/salud':             { es: '/es/seguros/salud',             en: '/en/health-insurance',          pt: '/pt/seguros/salud' },
  // Dental
  '/es/seguros/dental':            { es: '/es/seguros/dental',            en: '/en/dental-insurance',          pt: '/pt/seguros/dental' },
  '/en/dental-insurance':          { es: '/es/seguros/dental',            en: '/en/dental-insurance',          pt: '/pt/seguros/dental' },
  '/pt/seguros/dental':            { es: '/es/seguros/dental',            en: '/en/dental-insurance',          pt: '/pt/seguros/dental' },
  // Auto Comercial
  '/es/seguros/auto-comercial':    { es: '/es/seguros/auto-comercial',    en: '/en/commercial-auto',           pt: '/pt/seguros/auto-comercial' },
  '/en/commercial-auto':           { es: '/es/seguros/auto-comercial',    en: '/en/commercial-auto',           pt: '/pt/seguros/auto-comercial' },
  '/pt/seguros/auto-comercial':    { es: '/es/seguros/auto-comercial',    en: '/en/commercial-auto',           pt: '/pt/seguros/auto-comercial' },
  // Comercial
  '/es/seguros/comercial':         { es: '/es/seguros/comercial',         en: '/en/business-insurance',        pt: '/pt/seguros/comercial' },
  '/en/business-insurance':        { es: '/es/seguros/comercial',         en: '/en/business-insurance',        pt: '/pt/seguros/comercial' },
  '/pt/seguros/comercial':         { es: '/es/seguros/comercial',         en: '/en/business-insurance',        pt: '/pt/seguros/comercial' },
  // Paquete Casa + Auto
  '/es/seguros/paquete-casa-auto': { es: '/es/seguros/paquete-casa-auto', en: '/en/home-auto-bundle',          pt: '/pt/seguros/paquete-casa-auto' },
  '/en/home-auto-bundle':          { es: '/es/seguros/paquete-casa-auto', en: '/en/home-auto-bundle',          pt: '/pt/seguros/paquete-casa-auto' },
  '/pt/seguros/paquete-casa-auto': { es: '/es/seguros/paquete-casa-auto', en: '/en/home-auto-bundle',          pt: '/pt/seguros/paquete-casa-auto' },
  // Protección Extra
  '/es/seguros/proteccion-extra':  { es: '/es/seguros/proteccion-extra',  en: '/en/extra-protection',          pt: '/pt/seguros/proteccion-extra' },
  '/en/extra-protection':          { es: '/es/seguros/proteccion-extra',  en: '/en/extra-protection',          pt: '/pt/seguros/proteccion-extra' },
  '/pt/seguros/proteccion-extra':  { es: '/es/seguros/proteccion-extra',  en: '/en/extra-protection',          pt: '/pt/seguros/proteccion-extra' },
  // Blog
  '/es/blog':                      { es: '/es/blog',                      en: '/en/blog',                      pt: '/pt/blog' },
  '/en/blog':                      { es: '/es/blog',                      en: '/en/blog',                      pt: '/pt/blog' },
  '/pt/blog':                      { es: '/es/blog',                      en: '/en/blog',                      pt: '/pt/blog' },
};

// Blog post slug mapping: each slug maps to its ES equivalent (canonical)
// PT blog slugs map to their ES counterparts for cross-language navigation
const BLOG_SLUG_TO_ES: Record<string, string> = {
  // EN → ES
  'car-insurance-complete-guide': 'seguro-de-auto-guia-completa',
  'insurance-without-ssn': 'seguro-sin-ssn',
  'life-insurance-for-immigrants': 'seguro-de-vida-para-inmigrantes',
  'what-to-do-after-car-accident': 'que-hacer-despues-accidente-auto',
  'renters-insurance-guide': 'seguro-de-inquilinos-renters-insurance',
  'how-to-save-on-car-insurance': 'como-ahorrar-seguro-de-auto',
  'health-insurance-complete-guide': 'seguro-de-salud-guia-completa',
  'business-insurance-complete-guide': 'seguro-comercial-guia-completa',
  // PT → ES (PT uses same slugs as ES)
  'seguro-de-auto-guia-completa': 'seguro-de-auto-guia-completa',
  'seguro-sin-ssn': 'seguro-sin-ssn',
  'seguro-de-vida-para-inmigrantes': 'seguro-de-vida-para-inmigrantes',
  'que-hacer-despues-accidente-auto': 'que-hacer-despues-accidente-auto',
  'seguro-de-inquilinos-renters-insurance': 'seguro-de-inquilinos-renters-insurance',
  'como-ahorrar-seguro-de-auto': 'como-ahorrar-seguro-de-auto',
  'seguro-de-salud-guia-completa': 'seguro-de-salud-guia-completa',
  'seguro-comercial-guia-completa': 'seguro-comercial-guia-completa',
};

// ES slug → EN slug
const ES_TO_EN: Record<string, string> = {
  'seguro-de-auto-guia-completa': 'car-insurance-complete-guide',
  'seguro-sin-ssn': 'insurance-without-ssn',
  'seguro-de-vida-para-inmigrantes': 'life-insurance-for-immigrants',
  'que-hacer-despues-accidente-auto': 'what-to-do-after-car-accident',
  'seguro-de-inquilinos-renters-insurance': 'renters-insurance-guide',
  'como-ahorrar-seguro-de-auto': 'how-to-save-on-car-insurance',
  'seguro-de-salud-guia-completa': 'health-insurance-complete-guide',
  'seguro-comercial-guia-completa': 'business-insurance-complete-guide',
};

// ES slug → PT slug (PT uses same slugs as ES for routing simplicity)
const ES_TO_PT: Record<string, string> = {
  'seguro-de-auto-guia-completa': 'seguro-de-auto-guia-completa',
  'seguro-sin-ssn': 'seguro-sin-ssn',
  'seguro-de-vida-para-inmigrantes': 'seguro-de-vida-para-inmigrantes',
  'que-hacer-despues-accidente-auto': 'que-hacer-despues-accidente-auto',
  'seguro-de-inquilinos-renters-insurance': 'seguro-de-inquilinos-renters-insurance',
  'como-ahorrar-seguro-de-auto': 'como-ahorrar-seguro-de-auto',
  'seguro-de-salud-guia-completa': 'seguro-de-salud-guia-completa',
  'seguro-comercial-guia-completa': 'seguro-comercial-guia-completa',
};

function detectLang(pathname: string): SupportedLang {
  if (pathname.startsWith('/en')) return 'en';
  if (pathname.startsWith('/pt')) return 'pt';
  return 'es';
}

function switchToLang(pathname: string, targetLang: SupportedLang): string {
  // Buscar en el mapa directo primero
  if (ROUTE_MAP[pathname]) return ROUTE_MAP[pathname][targetLang];

  // Blog post: intentar mapear slug entre idiomas
  const blogMatch = pathname.match(/^\/(es|en|pt)\/blog\/(.+)$/);
  if (blogMatch) {
    const currentLang = blogMatch[1] as SupportedLang;
    const slug = blogMatch[2];

    // Normalize to ES slug first
    let esSlug: string;
    if (currentLang === 'es') {
      esSlug = slug;
    } else {
      esSlug = BLOG_SLUG_TO_ES[slug] ?? slug;
    }

    // Now convert from ES to target
    if (targetLang === 'es') return `/es/blog/${esSlug}`;
    if (targetLang === 'en') {
      const enSlug = ES_TO_EN[esSlug];
      if (enSlug) return `/en/blog/${enSlug}`;
    }
    if (targetLang === 'pt') {
      const ptSlug = ES_TO_PT[esSlug];
      if (ptSlug) return `/pt/blog/${ptSlug}`;
    }

    return `/${targetLang}/blog`;
  }

  // Fallback: reemplazar prefijo de idioma
  const currentLang = detectLang(pathname);
  if (currentLang === targetLang) return pathname;

  const prefixRegex = /^\/(es|en|pt)/;
  if (prefixRegex.test(pathname)) {
    return pathname.replace(prefixRegex, `/${targetLang}`);
  }
  return `/${targetLang}${pathname === '/' ? '' : pathname}`;
}

const LANG_CONFIG: { lang: SupportedLang; flag: string; label: string }[] = [
  { lang: 'es', flag: '🇪🇸', label: 'Español' },
  { lang: 'en', flag: '🇺🇸', label: 'English' },
  { lang: 'pt', flag: '🇧🇷', label: 'Português' },
];

export default function LanguageSwitcher({ scrolled }: { scrolled?: boolean }) {
  const pathname = usePathname();
  const currentLang = detectLang(pathname);
  const currentConfig = LANG_CONFIG.find((c) => c.lang === currentLang) ?? LANG_CONFIG[0];
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Cambiar idioma / Change language / Mudar idioma"
        className={`flex items-center gap-1.5 px-2.5 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
          scrolled
            ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            : 'text-white/80 hover:text-white hover:bg-white/10'
        }`}
      >
        <Globe className="w-4 h-4" />
        <span className="text-sm">{currentConfig.flag}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-44 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 py-1">
          {LANG_CONFIG.map((config, i) => (
            <div key={config.lang}>
              {i > 0 && <div className="mx-4 h-px bg-slate-100" />}
              <Link
                href={switchToLang(pathname, config.lang)}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <span>{config.flag}</span>
                <span className={currentLang === config.lang ? 'font-semibold text-slate-900' : ''}>
                  {config.label}
                </span>
                {currentLang === config.lang && <Check className="w-3.5 h-3.5 ml-auto text-slate-800" />}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
