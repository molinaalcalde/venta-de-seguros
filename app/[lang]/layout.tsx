import type { Metadata } from 'next';
import WhatsAppButton from '@/components/WhatsAppButton';

const BASE_URL = 'https://consultingbymf.com';

type Props = {
  params: { lang: string };
  children: React.ReactNode;
};

export function generateStaticParams() {
  return [{ lang: 'es' }, { lang: 'en' }, { lang: 'pt' }];
}

const META: Record<string, { title: string; description: string; keywords: string[]; ogTitle: string; ogDesc: string; twTitle: string; twDesc: string }> = {
  es: {
    title: 'Agente de Seguros en Español | ITIN aceptado · 10+ Aseguradoras · Cotización gratis',
    description: 'Agente independiente compara 10+ aseguradoras de auto, salud, vida, dental y más. Atención 100% en español. ITIN aceptado. Sin SSN para cotizar. Cotización gratis.',
    keywords: ['agente de seguros en español', 'comparar seguros en español', 'seguro de auto con ITIN', 'agente independiente de seguros', 'cotizar seguro de auto en español', 'seguro de salud en español', 'seguro de vida sin SSN', 'seguros para hispanos USA', 'seguro de auto ITIN', 'cotizar seguro gratis en español'],
    ogTitle: 'Agente Independiente de Seguros en Español | Maria Fernanda',
    ogDesc: 'Compara 10+ aseguradoras en español. Auto, salud, vida, dental, mascotas y comercial. ITIN aceptado. Sin SSN. Cotización gratis.',
    twTitle: 'Maria Fernanda Insurance Consulting | Seguros en Español',
    twDesc: 'Seguros de auto, vida, salud, mascotas y comerciales para la comunidad hispana. Sin SSN. Acepta ITIN.',
  },
  en: {
    title: 'Independent Insurance Agent | Compare 10+ Carriers · Annual Review · Free Quote',
    description: 'Independent agent comparing 10+ carriers for car, health, life, pet, and business insurance. Annual review and claims advocacy included. Free quote.',
    keywords: ['independent insurance agent', 'compare car insurance rates', 'insurance agent near me', 'switch car insurance save money', 'compare insurance quotes', 'home auto insurance bundle', 'best car insurance rates', 'life insurance cost estimate', 'pet insurance plans', 'small business liability insurance'],
    ogTitle: 'Independent Insurance Agent | Compare 10+ Carriers · Maria Fernanda',
    ogDesc: 'Compare 10+ carriers for car, health, life, pet, and business insurance. Annual review and claims advocacy included. Free quote.',
    twTitle: 'Independent Insurance Agent | Compare 10+ Carriers',
    twDesc: 'Compare rates across 10+ carriers. Annual review and claims advocacy included. Car, health, life, pet, and business. Free quote.',
  },
  pt: {
    title: 'Agente de Seguros Independente | ITIN aceito · 10+ Seguradoras · Cotação grátis',
    description: 'Agente independente compara 10+ seguradoras de carro, saúde, vida e comercial. Atendimento em português. ITIN aceito. Sem SSN para cotar. Cotação grátis.',
    keywords: ['seguro de carro nos EUA', 'seguro para brasileiros', 'seguro com ITIN', 'agente de seguros em português', 'seguro de saúde Estados Unidos', 'seguro de vida nos EUA', 'seguro comercial para brasileiros', 'insurance em português', 'seguro sem SSN', 'cotação de seguro grátis'],
    ogTitle: 'Agente Independente de Seguros em Português | Maria Fernanda',
    ogDesc: 'Compara 10+ seguradoras em português. Carro, saúde, vida e comercial. ITIN aceito. Sem SSN. Cotação grátis.',
    twTitle: 'Maria Fernanda Insurance Consulting | Seguros em Português',
    twDesc: 'Seguros de carro, vida, saúde e comerciais para a comunidade brasileira. Sem SSN. Aceita ITIN.',
  },
};

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  const { lang } = params;
  const m = META[lang] ?? META.es;

  return {
    metadataBase: new URL(BASE_URL),
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    alternates: {
      canonical: `${BASE_URL}/${lang}`,
      languages: {
        'es-US': `${BASE_URL}/es`,
        'en-US': `${BASE_URL}/en`,
        'pt-BR': `${BASE_URL}/pt`,
        'x-default': `${BASE_URL}/es`,
      },
    },
    openGraph: {
      title: m.ogTitle,
      description: m.ogDesc,
      type: 'website',
      locale: lang === 'en' ? 'en_US' : lang === 'pt' ? 'pt_BR' : 'es_US',
      url: `${BASE_URL}/${lang}`,
      siteName: 'Maria Fernanda Insurance Consulting',
    },
    twitter: {
      card: 'summary_large_image',
      title: m.twTitle,
      description: m.twDesc,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
  };
}

export default function LangLayout({ children, params }: Props) {
  return (
    <>
      {children}
      <WhatsAppButton />
    </>
  );
}
