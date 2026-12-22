import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Script from 'next/script';
import './globals.css';

const BASE_URL = 'https://consultingbymf.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  verification: {
    google: 'H2IclkR-wZjsbdPLzZB0ZiTHhbEV8B64Ig-z7hE-DXk',
  },
  title: {
    default: 'Maria Fernanda Insurance Consulting | Seguros en Español para la Comunidad Hispana',
    template: '%s | Maria Fernanda Insurance Consulting',
  },
  description:
    'Seguros de auto, vida, salud, mascotas y comerciales para la comunidad hispana en Estados Unidos. Atención 100% en español. Cotiza online en menos de un minuto. Acepta ITIN.',
  keywords: [
    'seguros en español',
    'seguro de vida en español',
    'seguro de auto hispanos',
    'seguro con ITIN',
    'seguros baratos hispanos',
    'seguro de salud en español USA',
    'agencia de seguros hispana',
    'agente independiente de seguros',
    'seguro sin SSN',
    'Medicare en español',
    'seguro de mascotas',
    'seguros comerciales hispanos',
    'Maria Fernanda Insurance Consulting',
    'insurance en español',
  ],
  alternates: {
    canonical: `${BASE_URL}/es`,
    languages: {
      'es-US': `${BASE_URL}/es`,
      'en-US': `${BASE_URL}/en`,
      'x-default': `${BASE_URL}/es`,
    },
  },
  openGraph: {
    title: 'Maria Fernanda Insurance Consulting | Seguros en Español para la Comunidad Hispana',
    description:
      'Seguros de auto, vida, salud, mascotas y comerciales con atención 100% en español. Cotiza sin SSN. Acepta ITIN. Agentes bilingüe certificados.',
    type: 'website',
    locale: 'es_US',
    url: `${BASE_URL}/es`,
    siteName: 'Maria Fernanda Insurance Consulting',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maria Fernanda Insurance Consulting | Seguros en Español',
    description:
      'Seguros de auto, vida, salud, mascotas y comerciales para la comunidad hispana. Cotiza online, sin SSN, atención 100% en español.',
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
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = headers();
  const lang = headersList.get('x-lang') ?? 'es';

  return (
    <html lang={lang === 'en' ? 'en-US' : lang === 'pt' ? 'pt-BR' : 'es-US'} className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <Script id="clarity-script" strategy="afterInteractive">
        {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","yphr231vpl");`}
      </Script>
      <Script id="gtm-script" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MBDSPTJH');`}
      </Script>
      <body className="bg-canvas text-[#171A1C] antialiased font-body">
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MBDSPTJH" height="0" width="0" style={{display:'none',visibility:'hidden'}} />
        </noscript>
        {children}
      </body>
    </html>
  );
}
