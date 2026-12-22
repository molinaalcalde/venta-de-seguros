import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import BlogHeaderClient from '@/components/BlogHeader';

const BASE_URL = 'https://consultingbymf.com';

type Props = {
  params: { lang: string };
  children: ReactNode;
};

const txt = (lang: string, key: string): string => {
  const m: Record<string, Record<string, string>> = {
    footerDesc: {
      es: 'Guías de seguros en español e inglés para la comunidad hispana en Estados Unidos. Sujeto a términos y condiciones.',
      en: 'Insurance guides in English and Spanish for the Hispanic community in the United States. Subject to terms and conditions.',
      pt: 'Guias de seguros em português para a comunidade brasileira nos Estados Unidos. Sujeito a termos e condições.',
    },
    quickLinks: { es: 'Enlaces', en: 'Quick Links', pt: 'Links Rápidos' },
    home: { es: 'Inicio', en: 'Home', pt: 'Início' },
    coverage: { es: 'Coberturas', en: 'Coverage', pt: 'Coberturas' },
    insurance: { es: 'Seguros', en: 'Insurance', pt: 'Seguros' },
    autoIns: { es: 'Seguro de Auto', en: 'Car Insurance', pt: 'Seguro de Carro' },
    lifeIns: { es: 'Seguro de Vida', en: 'Life Insurance', pt: 'Seguro de Vida' },
    healthIns: { es: 'Seguro de Salud', en: 'Health Insurance', pt: 'Seguro de Saúde' },
    petIns: { es: 'Seguro de Mascotas', en: 'Pet Insurance', pt: 'Seguro de Pets' },
    rights: { es: 'Todos los derechos reservados.', en: 'All rights reserved.', pt: 'Todos os direitos reservados.' },
    privacy: { es: 'Privacidad', en: 'Privacy', pt: 'Privacidade' },
    terms: { es: 'Términos', en: 'Terms', pt: 'Termos' },
  };
  return m[key]?.[lang] ?? m[key]?.es ?? key;
};

// Insurance page links per language
const insLinks = (lang: string) => [
  { href: lang === 'en' ? '/en/car-insurance' : `/${lang}/seguros/auto`, label: txt(lang, 'autoIns') },
  { href: lang === 'en' ? '/en/life-insurance' : `/${lang}/seguros/vida`, label: txt(lang, 'lifeIns') },
  { href: lang === 'en' ? '/en/health-insurance' : `/${lang}/seguros/salud`, label: txt(lang, 'healthIns') },
  { href: lang === 'en' ? '/en/pet-insurance' : `/${lang}/seguros/mascotas`, label: txt(lang, 'petIns') },
];

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  return {
    alternates: {
      canonical: `${BASE_URL}/${params.lang}/blog`,
      languages: {
        'es-US': `${BASE_URL}/es/blog`,
        'en-US': `${BASE_URL}/en/blog`,
        'pt-BR': `${BASE_URL}/pt/blog`,
        'x-default': `${BASE_URL}/es/blog`,
      },
    },
    openGraph: {
      locale: params.lang === 'en' ? 'en_US' : params.lang === 'pt' ? 'pt_BR' : 'es_US',
    },
  };
}

export default function BlogLayout({ children, params }: Props) {
  const lang = params.lang;

  return (
    <div className="min-h-screen bg-[#fafbfa] flex flex-col">
      <BlogHeaderClient lang={lang as 'es' | 'en' | 'pt'} />
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Brand */}
            <div>
              <Link href={`/${lang}`} className="block mb-3">
                <img src="/logo.png" alt="Maria Fernanda Insurance Consulting" className="h-8 w-auto brightness-0 invert" />
              </Link>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
                {txt(lang, 'footerDesc')}
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-widest mb-4">
                {txt(lang, 'quickLinks')}
              </h3>
              <div className="flex flex-col gap-2.5 text-sm">
                <Link href={`/${lang}`} className="hover:text-white transition-colors w-fit">
                  {txt(lang, 'home')}
                </Link>
                <Link href={`/${lang}/blog`} className="hover:text-white transition-colors w-fit">
                  Blog
                </Link>
                <Link href={`/${lang}#coberturas-destacadas`} className="hover:text-white transition-colors w-fit">
                  {txt(lang, 'coverage')}
                </Link>
                <Link href={`/${lang}#faq`} className="hover:text-white transition-colors w-fit">
                  FAQ
                </Link>
              </div>
            </div>

            {/* Insurance types */}
            <div>
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-widest mb-4">
                {txt(lang, 'insurance')}
              </h3>
              <div className="flex flex-col gap-2.5 text-sm">
                {insLinks(lang).map((link) => (
                  <Link key={link.href} href={link.href} className="hover:text-white transition-colors w-fit">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-600">
              &copy; {new Date().getFullYear()} Maria Fernanda Insurance Consulting. {txt(lang, 'rights')}
            </p>
            <div className="flex gap-5 text-xs text-slate-600">
              <Link href={`/${lang}/privacidad`} className="hover:text-slate-400 transition-colors">
                {txt(lang, 'privacy')}
              </Link>
              <Link href={`/${lang}/terminos`} className="hover:text-slate-400 transition-colors">
                {txt(lang, 'terms')}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
