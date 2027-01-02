import type { Metadata } from 'next';
const BASE = 'https://consultingbymf.com';
export function generateStaticParams() { return [{ lang: 'es' }, { lang: 'en' }]; }
export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  const isEn = params.lang === 'en';
  return {
    metadataBase: new URL(BASE),
    title: isEn
      ? 'Commercial Truck Insurance | Owner-Operators · Fleets · New Authority'
      : 'Seguro de Camiones Comerciales | Owner-Operators · Flotas · Autoridad Nueva',
    description: isEn
      ? 'Commercial truck insurance for owner-operators, fleets, and new authority carriers. Liability, cargo, physical damage, bobtail, reefer breakdown. Independent agent compares trucking-specialized carriers.'
      : 'Seguro de camiones comerciales para owner-operators, flotas y autoridad nueva. Liability, cargo, physical damage, bobtail, reefer breakdown. Agente independiente compara aseguradoras especializadas en trucking.',
    alternates: {
      canonical: isEn ? `${BASE}/en/truck-insurance` : `${BASE}/es/seguros/camiones`,
      languages: {
        'es-US': `${BASE}/es/seguros/camiones`,
        'en-US': `${BASE}/en/truck-insurance`,
        'x-default': `${BASE}/es/seguros/camiones`,
      },
    },
    openGraph: {
      title: isEn
        ? 'Commercial Truck Insurance | Maria Fernanda Insurance'
        : 'Seguro de Camiones Comerciales | Maria Fernanda Insurance',
      description: isEn
        ? 'Owner-operators, fleets, new authority. Liability, cargo, bobtail, reefer breakdown. Free quote.'
        : 'Owner-operators, flotas, autoridad nueva. Liability, cargo, bobtail, reefer breakdown. Cotización gratis.',
      url: isEn ? `${BASE}/en/truck-insurance` : `${BASE}/es/seguros/camiones`,
      siteName: 'Maria Fernanda Insurance Consulting',
      locale: isEn ? 'en_US' : 'es_US',
      type: 'website',
    },
    robots: { index: true, follow: true },
  };
}
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
