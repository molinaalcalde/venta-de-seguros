'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  PawPrint, CheckCircle, Stethoscope, FirstAidKit,
  Syringe, Pill, ArrowRight, MapPin, ArrowLeft, Star,
  Shield, Lock, Headset, CreditCard, Tooth, Heart, CurrencyDollar,
} from '@phosphor-icons/react';
import { usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';
import QuoteModal from '@/components/QuoteModal';
import LanguageSwitcher from '@/components/LanguageSwitcher';

// ── Affiliate config ─────────────────────────────────────────────────────────
const FETCH_URL =
  'https://www.fetchpet.com/mypet?a=FC87573&utm_source=firstconnect&utm_medium=brokerportal&utm_campaign=firstconnect_email&c=firstconnect&p=firstconnect&v=FVPCTRL';

const FETCH_STATES = new Set(['NJ', 'FL', 'IA', 'NV', 'PA', 'RI', 'TX']);

const STATE_NAMES_ES: Record<string, string> = {
  NJ: 'Nueva Jersey', FL: 'Florida', IA: 'Iowa',
  NV: 'Nevada', PA: 'Pensilvania', RI: 'Rhode Island', TX: 'Texas',
};
const STATE_NAMES_EN: Record<string, string> = {
  NJ: 'New Jersey', FL: 'Florida', IA: 'Iowa',
  NV: 'Nevada', PA: 'Pennsylvania', RI: 'Rhode Island', TX: 'Texas',
};

// ── Content ──────────────────────────────────────────────────────────────────
const CONTENT = {
  es: {
    plans: [
      { name: '70% Reembolso', tier: '70%', desc: 'Opción de menor costo. Tú cubres el 30% del gasto elegible y recuperas el 70%.', highlight: false, cta: 'Cotizar 70%' },
      { name: '80% Reembolso', tier: '80%', desc: 'El equilibrio ideal. Recuperas el 80% de los gastos elegibles cubiertos.', highlight: true, cta: 'Cotizar 80%' },
      { name: '90% Reembolso', tier: '90%', desc: 'Máxima cobertura. Recuperas el 90% de los gastos elegibles cubiertos.', highlight: false, cta: 'Cotizar 90%' },
    ],
    planFeatures: ['Cualquier vet en Estados Unidos', 'Cuidado dental de tu mascota', 'Fee de consulta incluido', 'Condiciones hereditarias de raza', 'Emergencias y cirugías', 'Medicamentos recetados'],
    plansMostPopular: 'Más popular',
    plansTitle: 'Elige tu',
    plansItalic: 'porcentaje de reembolso',
    plansSubtitle: 'Todos los planes cubren lo mismo. Tú decides cuánto recuperar. El precio se ajusta según tu mascota y estado.',
    coverage: [
      { label: 'Cualquier veterinario en Estados Unidos' },
      { label: 'Cuidado dental de tu mascota (todos los dientes adultos)' },
      { label: 'Emergencias y hospitalizaciones' },
      { label: 'Fee de consulta médica incluido' },
      { label: 'Condiciones hereditarias y de raza' },
      { label: 'Medicamentos y diagnósticos de laboratorio' },
    ],
    coverageTitle: '¿Qué está',
    coverageItalic: 'cubierto?',
    coverageSubtitle: 'Cobertura real para tu perro o gato. Sujeto a términos y condiciones.',
    howTitle: 'Cómo funciona el reembolso',
    howSubtitle: 'Simple, rápido',
    howItalic: 'y sin burocracia.',
    howSteps: [
      'Llevas a tu mascota a cualquier veterinario con licencia en Estados Unidos',
      'Pagas la factura y subes el recibo al portal de seguros (app o web)',
      'Recibes tu reembolso según tu plan en aproximadamente una semana',
    ],
    howDisclaimer: 'Sujeto a los términos y condiciones de la póliza.',
    quoteTitle: 'Cotiza en línea',
    quoteItalic: 'en 5 minutos',
    quoteEligible: () => `Obtén el precio real para tu perro o gato. 100% en línea, sin compromiso.`,
    quoteNotEligible: 'Un asesor en español te guía en todo el proceso sin costo.',
    quoteSteps: [
      { step: '01', title: 'Datos de tu mascota', desc: 'Ingresa el nombre, raza, edad y sexo de tu perro o gato. El sistema actualiza el precio en tiempo real.' },
      { step: '02', title: 'Personaliza tu plan', desc: 'Elige el porcentaje de reembolso (70%, 80% o 90%), el deductible y el máximo anual según tu presupuesto.' },
      { step: '03', title: 'Paga y activa', desc: 'Paga con tarjeta de crédito o débito. La póliza queda activa de inmediato. Recibes tu póliza por email.' },
    ],
    quoteCTAEligible: () => ({ title: `Asegura a tu mascota`, desc: 'Cotiza en línea el seguro para tu perro o gato. Sin compromiso, sin llamadas.', btn: 'Asegurar a mi mascota ahora' }),
    quoteCTANotEligible: { title: 'Asegura a tu mascota', titleItalic: 'hoy mismo', desc: 'Un asesor en español te guía en todo el proceso sin costo.', btn: 'Cotizar seguro para mi mascota' },
    whyTitle: '¿Por qué',
    whyItalic: 'elegirnos?',
    whyCards: [
      { title: 'Cualquier Veterinario', desc: 'Lleva a tu mascota a cualquier veterinario con licencia en Estados Unidos, incluyendo especialistas y urgencias. Sin red restringida ni referencias.' },
      { title: 'Tú eliges el plan', desc: 'Elige el porcentaje de reembolso (70%, 80% o 90%), el deductible y el máximo anual según tu presupuesto.' },
      { title: 'Todo en Español', desc: 'Agentes reales que te atienden en español de principio a fin. Sin menús automáticos ni traductores.' },
      { title: 'Sin Sorpresas', desc: 'El precio que ves es el que pagas. Sin cargos de inscripción ni cobros ocultos.' },
    ],
    testimonialsTitle: 'Lo que dicen',
    testimonialsItalic: 'nuestros clientes',
    testimonials: [
      { name: 'Carmen R.', location: 'Houston, Texas', text: 'Mi perro tuvo una cirugía de emergencia. Subí la factura al portal esa misma noche y en menos de una semana me depositaron el 80% de todo. No creía que fuera tan fácil.', plan: '80% Reembolso' },
      { name: 'Andrés M.', location: 'Miami, Florida', text: 'Pensé que el proceso iba a ser complicado. Entré al portal, ingresé los datos de mi gata y en 10 minutos tenía la póliza activa. No esperaba que fuera tan directo.', plan: '70% Reembolso' },
      { name: 'Lucía P.', location: 'Newark, New Jersey', text: 'Tres mascotas aseguradas con el 90% de reembolso. El servicio en español es real, hablas con una persona, no con un menú automático.', plan: '90% Reembolso' },
    ],
    testimonialsNote: '',
    availTitle: 'Disponibilidad de compra directa en línea',
    availDesc: 'La compra directa en línea está disponible en: Nueva Jersey, Florida, Iowa, Nevada, Pensilvania, Rhode Island y Texas. Para residentes de otros estados, un asesor en español te guiará en el proceso sin costo.',
    faqTitle: 'Preguntas',
    faqItalic: 'frecuentes',
    faq: [
      { q: '¿Necesito SSN o ITIN para asegurar a mi mascota?', a: 'No. No se requiere SSN ni ITIN. Para asegurar a tu mascota solo necesitas tu nombre, dirección y los datos básicos de tu mascota: nombre, raza, edad y sexo. El proceso es completamente en línea.' },
      { q: '¿Cómo funciona el reembolso?', a: 'El proceso es simple: llevas a tu mascota a cualquier veterinario con licencia en EE.UU. o Canadá, pagas la factura, y luego subes el recibo al portal de seguros. Recibes tu reembolso según el porcentaje de tu plan (70%, 80% o 90%) en aproximadamente una semana.' },
      { q: '¿Cuánto tiempo tarda el reembolso?', a: 'En promedio, los reembolsos se procesan en menos de una semana una vez que subes la factura al portal. Los tiempos exactos pueden variar según el caso. Sujeto a términos y condiciones.' },
      { q: '¿Cuánto cuesta el seguro de mascotas?', a: 'El precio varía según la raza, edad, estado y el porcentaje de reembolso que elijas (70%, 80% o 90%). También puedes personalizar el deductible y el máximo anual para ajustar el precio a tu presupuesto. Para obtener el precio exacto para tu mascota, cotiza en línea — es gratis y sin compromiso. Sujeto a términos y condiciones.' },
      { q: '¿Puedo ir a cualquier veterinario?', a: 'Sí. No hay red restringida. Puedes llevar a tu mascota a cualquier veterinario con licencia en Estados Unidos, incluyendo especialistas y hospitales de emergencia. La cobertura también aplica en Canadá. No aplica fuera de EE.UU. y Canadá.' },
      { q: '¿El seguro cubre enfermedades preexistentes?', a: 'Las enfermedades preexistentes generalmente no están cubiertas. Las condiciones hereditarias de raza sí pueden estar cubiertas si no eran preexistentes al momento de contratar la póliza. Consulta los términos exactos con un asesor para tu caso específico.' },
      { q: '¿La compra en línea está disponible en mi estado?', a: 'Dependiendo de tu estado, puedes completar el proceso 100% en línea o con la ayuda de un asesor en español sin costo. Ingresa tu ubicación y te indicamos la mejor opción disponible para ti.' },
    ],
    footerInsurance: 'Nuestros Seguros',
    footerLinks: [
      { href: '/seguros/auto', label: 'Seguro de Auto' },
      { href: '/seguros/vida', label: 'Seguro de Vida' },
      { href: '/seguros/salud', label: 'Seguro de Salud' },
      { href: '/seguros/dental', label: 'Seguro Dental' },
      { href: '/seguros/mascotas', label: 'Seguro de Mascotas' },
      { href: '/seguros/auto-comercial', label: 'Auto Comercial' },
      { href: '/seguros/comercial', label: 'Seguro Comercial' },
      { href: '/seguros/paquete-casa-auto', label: 'Paquete Casa + Auto' },
      { href: '/seguros/proteccion-extra', label: 'Protección Extra' },
    ],
    footerDisclaimer: 'Los precios son referenciales y varían según raza, edad, estado y plan elegido. Sujeto a aprobación y términos y condiciones de Fetch Pet Insurance. Maria Fernanda Insurance Consulting actúa como agente afiliado de Fetch Pet Insurance en los estados indicados.',
    heroBadge1: '1 de cada 3 mascotas necesitará una emergencia · Desde $30/mes',
    heroBadge2: '',
    heroTitle: 'Seguro de',
    heroTitleSpan: 'Mascotas',
    heroItalic: 'que reembolsa rápido',
    heroDesc: 'Ve a cualquier veterinario en Estados Unidos. Sube la factura al portal y recibe tu reembolso de hasta el 90% en menos de una semana.',
    heroCTAEligible: 'Cotizar seguro para mi mascota',
    heroCTANotEligible: 'Cotizar seguro para mi mascota',
    heroSubtext: 'Precio personalizable · Sin compromiso',
    statsBar: [
      { value: 'Hasta 90%', label: 'De reembolso' },
      { value: 'Cualquier', label: 'Veterinario en Estados Unidos' },
      { value: 'Rápido', label: 'Reembolso en días' },
      { value: 'Cualquier', label: 'Edad de tu mascota' },
    ],
    features: [
      { icon: Stethoscope, title: 'Cualquier Veterinario', desc: 'No hay red restringida. Lleva a tu mascota a cualquier veterinario con licencia en Estados Unidos — incluyendo especialistas y emergencias.' },
      { icon: CurrencyDollar, title: 'Hasta 90% de Reembolso', desc: 'Tú eliges el porcentaje: 70%, 80% o 90% de los gastos elegibles cubiertos. También personalizas el deductible y el máximo anual. Sujeto a términos y condiciones.' },
      { icon: Heart, title: 'Sin límite de edad', desc: 'Puedes asegurar a tu perro o gato sin importar su edad. Muchos seguros rechazan mascotas mayores o cobran más por serlo. Aquí no hay límite de edad para inscribirse.' },
    ],
    quoteBtnEligible: 'Ver precio para mi perro o gato',
    quoteBtnNotEligible: 'Hablar con un asesor en español',
    navBack: 'Cotizar gratis',
    fetchRedirectNote: 'Te conectamos con Fetch Pet Insurance para tu cotización · Maria Fernanda, agente certificada',
    noCommit: 'Sin compromiso · Respuesta en menos de 24 horas',
    footerTagline: 'Seguros para la comunidad hispana · Cualquier veterinario en EE.UU.',
  },
  en: {
    plans: [
      { name: '70% Reimbursement', tier: '70%', desc: 'Most affordable option. You cover 30% of the eligible expense and get 70% back.', highlight: false, cta: 'Quote 70%' },
      { name: '80% Reimbursement', tier: '80%', desc: 'The ideal balance. Get back 80% of covered eligible expenses.', highlight: true, cta: 'Quote 80%' },
      { name: '90% Reimbursement', tier: '90%', desc: 'Maximum coverage. Get 90% back on covered eligible expenses.', highlight: false, cta: 'Quote 90%' },
    ],
    planFeatures: ['Any vet in the United States', 'Pet dental care included', 'Office visit fee included', 'Hereditary and breed conditions', 'Emergencies and surgeries', 'Medications and lab tests'],
    plansMostPopular: 'Most popular',
    plansTitle: 'Choose your',
    plansItalic: 'reimbursement percentage',
    plansSubtitle: 'All plans cover the same things. You decide how much to recover. Price adjusts by pet and state.',
    coverage: [
      { label: 'Any vet in the United States' },
      { label: 'Pet dental care (all adult teeth covered)' },
      { label: 'Emergencies and hospitalizations' },
      { label: 'Office visit fee included' },
      { label: 'Hereditary and breed conditions' },
      { label: 'Medications and lab tests' },
    ],
    coverageTitle: "What's",
    coverageItalic: 'covered?',
    coverageSubtitle: 'Real coverage for your dog or cat. Subject to terms and conditions.',
    howTitle: 'How reimbursement works',
    howSubtitle: 'Simple, fast',
    howItalic: 'and hassle-free.',
    howSteps: [
      'Take your pet to any licensed vet in the United States',
      'Pay the bill and upload the receipt to the insurance portal (app or web)',
      'You receive your reimbursement according to your plan in approximately one week',
    ],
    howDisclaimer: 'Subject to the terms and conditions of the policy.',
    quoteTitle: 'Get a quote online',
    quoteItalic: 'in 5 minutes',
    quoteEligible: () => `Get the real price for your dog or cat. 100% online, no commitment.`,
    quoteNotEligible: 'A licensed agent guides you through the entire process at no cost.',
    quoteSteps: [
      { step: '01', title: "Your pet's info", desc: "Enter the name, breed, age, and sex of your dog or cat. The system updates the price in real time." },
      { step: '02', title: 'Customize your plan', desc: 'Choose your reimbursement percentage (70%, 80%, or 90%), deductible, and annual maximum to fit your budget.' },
      { step: '03', title: 'Pay and activate', desc: "Pay with credit or debit card. Policy is active immediately. You'll receive your policy by email." },
    ],
    quoteCTAEligible: () => ({ title: `Insure your pet`, desc: 'Get a quote online for your dog or cat. No commitment, no calls.', btn: 'Insure my pet now' }),
    quoteCTANotEligible: { title: 'Insure your pet', titleItalic: 'today', desc: 'A licensed agent guides you through the process. No commitment.', btn: 'Get a quote for my pet' },
    whyTitle: 'Why',
    whyItalic: 'choose us?',
    whyCards: [
      { title: 'Any Vet, No Referrals', desc: 'Visit any licensed vet in the United States, including specialists and emergency hospitals. No network restrictions, no referrals needed.' },
      { title: 'You Set the Price', desc: 'Choose your reimbursement level (70%, 80%, or 90%), your deductible, and your annual maximum. Your plan, your budget.' },
      { title: 'A Real Agent, Not a Bot', desc: 'A licensed insurance agent reviews your options with you personally. No chatbots, no automated menus, no pressure.' },
      { title: 'No Hidden Fees', desc: 'The quote you see is what you pay. No enrollment fees, no surprise charges, no fine print traps.' },
    ],
    testimonialsTitle: "What our",
    testimonialsItalic: 'clients say',
    testimonials: [
      { name: 'Carmen R.', location: 'Houston, Texas', text: 'My dog had emergency surgery. I uploaded the invoice that same night and in less than a week they deposited 80% of everything. I didn\'t think it would be that easy.', plan: '80% Reimbursement' },
      { name: 'Andrés M.', location: 'Miami, Florida', text: 'I wasn\'t sure if I could get pet insurance for my cat. They walked me through everything and in 10 minutes the policy was active. Super easy.', plan: '70% Reimbursement' },
      { name: 'Lucía P.', location: 'Newark, New Jersey', text: 'Three pets insured at 90% reimbursement. You actually talk to a real person, not a bot or automated menu. Quick and straightforward.', plan: '90% Reimbursement' },
    ],
    testimonialsNote: '',
    availTitle: 'Direct online purchase availability',
    availDesc: 'Direct online purchase is available in: New Jersey, Florida, Iowa, Nevada, Pennsylvania, Rhode Island, and Texas. For residents of other states, a licensed agent will guide you through the process at no cost.',
    faqTitle: 'Frequently',
    faqItalic: 'asked questions',
    faq: [
      { q: 'How does reimbursement work?', a: 'The process is simple: take your pet to any licensed vet in the U.S., pay the bill, then upload the receipt to the insurance portal. You receive your reimbursement based on your chosen percentage (70%, 80%, or 90%) in approximately one week.' },
      { q: 'How long does reimbursement take?', a: 'On average, reimbursements are processed in less than a week once you upload the invoice to the portal. Exact times may vary. Subject to terms and conditions.' },
      { q: 'How much does pet insurance cost?', a: 'The price varies based on breed, age, state, and your chosen reimbursement percentage (70%, 80%, or 90%). You can also customize the deductible and annual maximum. Get your exact price online — free and no commitment. Subject to terms and conditions.' },
      { q: 'Can I go to any vet?', a: "Yes. There's no restricted network. You can take your pet to any licensed vet in the United States, including specialists and emergency hospitals. Coverage also applies in Canada. Does not apply outside the U.S. and Canada." },
      { q: 'Does insurance cover pre-existing conditions?', a: 'Pre-existing conditions are generally not covered. Hereditary breed conditions may be covered if they were not pre-existing when the policy was purchased. Consult an advisor for your specific case.' },
      { q: 'Can I sign up online regardless of my state?', a: 'Depending on your state, you can complete the process fully online or with the help of a licensed agent at no cost. Enter your location and we will show you the best option available.' },
    ],
    footerInsurance: 'Our Insurance',
    footerLinks: [
      { href: '/en/seguros/auto', label: 'Car Insurance' },
      { href: '/en/seguros/vida', label: 'Life Insurance' },
      { href: '/en/seguros/salud', label: 'Health Insurance' },
      { href: '/en/seguros/dental', label: 'Dental Insurance' },
      { href: '/en/seguros/mascotas', label: 'Pet Insurance' },
      { href: '/en/seguros/auto-comercial', label: 'Commercial Auto' },
      { href: '/en/seguros/comercial', label: 'Business Insurance' },
      { href: '/en/seguros/paquete-casa-auto', label: 'Home + Auto Bundle' },
      { href: '/en/seguros/proteccion-extra', label: 'Umbrella Coverage' },
    ],
    footerDisclaimer: 'Prices are for reference and vary by breed, age, state, and chosen plan. Subject to approval and Fetch Pet Insurance terms and conditions. Maria Fernanda Insurance Consulting acts as an affiliate agent for Fetch Pet Insurance in the indicated states.',
    heroBadge1: '1 in 3 pets will face an emergency · From $30/mo',
    heroBadge2: 'Any licensed US vet',
    heroTitle: 'Pet Insurance that',
    heroTitleSpan: '',
    heroItalic: 'reimburses fast',
    heroDesc: 'Visit any vet in the United States. Upload the invoice to the portal and receive your reimbursement of up to 90% in less than a week.',
    heroCTAEligible: 'Get a quote for my pet',
    heroCTANotEligible: 'Get a quote for my pet',
    heroSubtext: 'Customizable price · No commitment',
    statsBar: [
      { value: 'Up to 90%', label: 'Reimbursement' },
      { value: 'Any', label: 'Vet in the USA' },
      { value: 'Fast', label: 'Reimbursement' },
      { value: 'Any', label: 'Pet age accepted' },
    ],
    features: [
      { icon: Stethoscope, title: 'Any Veterinarian', desc: 'No restricted network. Take your pet to any licensed vet in the United States — including specialists and emergency hospitals.' },
      { icon: CurrencyDollar, title: 'Up to 90% Reimbursement', desc: 'You choose the percentage: 70%, 80%, or 90% of covered eligible expenses. Also customize deductible and annual maximum. Subject to terms and conditions.' },
      { icon: Heart, title: 'No age limit', desc: 'You can insure your dog or cat at any age. Many pet insurance plans turn away older pets or charge more for them. There is no age limit to enroll.' },
    ],
    quoteBtnEligible: 'See price for my dog or cat',
    quoteBtnNotEligible: 'Talk to a licensed agent',
    navBack: 'Get a free quote',
    fetchRedirectNote: 'We connect you with Fetch Pet Insurance for your quote · Maria Fernanda, certified agent',
    noCommit: 'No commitment · Response within 24 hours',
    footerTagline: 'Pet insurance for families across the US · Any licensed vet · Annual review included',
  },
};

// ── Coverage icons ───────────────────────────────────────────────────────────
const COVERAGE_ICONS = [Stethoscope, Tooth, FirstAidKit, CheckCircle, Heart, Pill];

export default function MascotasLangPage({ params }: { params: { lang: string } }) {
  const { lang } = params;
  const isEn = lang === 'en';
  const c = isEn ? CONTENT.en : CONTENT.es;
  const STATE_NAMES = isEn ? STATE_NAMES_EN : STATE_NAMES_ES;

  const [quoteOpen, setQuoteOpen]   = useState(false);
  const [userState, setUserState]   = useState<string | null>(null);
  const [geoLoading, setGeoLoading] = useState(true);
  const [openFaq, setOpenFaq]       = useState<number | null>(null);
  const [scrolled, setScrolled]     = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const esHref = pathname.startsWith('/en') ? pathname.replace(/^\/en/, '/es') : pathname;
  const enHref = pathname.startsWith('/es') ? pathname.replace(/^\/es/, '/en') : pathname;

  useEffect(() => {
    if (mobileMenuOpen) { document.body.style.overflow = 'hidden'; } else { document.body.style.overflow = ''; }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    fetch('https://ip-api.com/json/?fields=regionCode')
      .then(r => r.json())
      .then(d => { if (d.regionCode) setUserState(d.regionCode); })
      .catch(() => {})
      .finally(() => setGeoLoading(false));
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // iOS video autoplay fix
  useEffect(() => {
    document.querySelectorAll('video').forEach((v) => {
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      (v as HTMLVideoElement).muted = true;
      (v as HTMLVideoElement).defaultMuted = true;
    });
    document.querySelectorAll<HTMLVideoElement>('video[autoplay]').forEach((v) => {
      if (v.paused) v.play().catch(() => {});
    });
  }, []);

  const isEligibleState = userState && FETCH_STATES.has(userState);
  const stateName = userState ? (STATE_NAMES[userState] ?? userState) : null;

  const schemas = [
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: c.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'Service',
      name: isEn ? 'Pet Insurance — Fetch Pet Insurance' : 'Seguro de Mascotas — Fetch Pet Insurance',
      description: isEn ? 'Pet insurance with up to 90% reimbursement. Any licensed vet in the USA. Annual policy review included.' : 'Seguro de mascotas con reembolso de hasta el 90%. Cualquier veterinario con licencia en EE.UU. o Canadá. Revisión anual incluida.',
      provider: { '@type': 'InsuranceAgency', name: 'Maria Fernanda Insurance Consulting', url: 'https://consultingbymf.com' },
      areaServed: { '@type': 'Country', name: 'United States' },
    },
  ];

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      {/* ── Navbar ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href={`/${lang}`} className="flex items-center gap-2 group shrink-0">
              <ArrowLeft weight="regular" className={`w-4 h-4 transition-colors ${scrolled ? 'text-slate-400 group-hover:text-slate-700' : 'text-white/70 group-hover:text-white'}`} />
              <img src="/logo.png" alt="Maria Fernanda Insurance Consulting" className={`h-8 w-auto transition-all duration-300 ${scrolled ? '' : 'brightness-0 invert'}`} />
            </Link>
            <div className="flex items-center gap-2">
              <div className="hidden lg:block"><LanguageSwitcher scrolled={scrolled} /></div>
              <button onClick={() => setQuoteOpen(true)} className={`hidden lg:inline-flex px-4 py-2 rounded-full text-xs font-semibold transition-all shadow-sm ${scrolled ? 'bg-slate-900 hover:bg-slate-800 text-white' : 'bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-sm'}`}>
                {c.navBack}
              </button>
              <button className={`lg:hidden flex flex-col gap-[5px] p-3 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-all duration-200 ${scrolled ? 'hover:bg-slate-100' : 'hover:bg-white/10'}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? (isEn ? 'Close menu' : 'Cerrar menú') : (isEn ? 'Open menu' : 'Abrir menú')} aria-expanded={mobileMenuOpen}>
                <span className={`block w-5 h-[2px] rounded-full transition-all duration-300 origin-center ${scrolled ? 'bg-navy-800' : 'bg-white'} ${mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`block w-5 h-[2px] rounded-full transition-all duration-300 ${scrolled ? 'bg-navy-800' : 'bg-white'} ${mobileMenuOpen ? 'opacity-0 scale-0' : ''}`} />
                <span className={`block w-5 h-[2px] rounded-full transition-all duration-300 origin-center ${scrolled ? 'bg-navy-800' : 'bg-white'} ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${mobileMenuOpen ? 'visible' : 'invisible pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-navy-800/60 backdrop-blur-sm transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setMobileMenuOpen(false)} />
        <div className={`absolute top-0 right-0 h-full w-[300px] max-w-[85vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between px-6 h-14 border-b border-slate-100/80">
            <span className="font-sans font-bold text-navy-800 text-sm tracking-tight">{isEn ? 'Menu' : 'Menú'}</span>
            <button onClick={() => setMobileMenuOpen(false)} className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-navy-800 hover:bg-slate-50 transition-all" aria-label={isEn ? 'Close menu' : 'Cerrar menú'}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex items-center gap-3 mx-4 mt-4 px-4 py-2.5 rounded-xl bg-slate-50">
            <Globe className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-500">{isEn ? 'Language' : 'Idioma'}</span>
            <div className="ml-auto flex items-center gap-1.5">
              <a href={esHref} onClick={() => setMobileMenuOpen(false)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${!isEn ? 'bg-white text-navy-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>ES</a>
              <a href={enHref} onClick={() => setMobileMenuOpen(false)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${isEn ? 'bg-white text-navy-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>EN</a>
            </div>
          </div>
          <nav className="flex flex-col px-4 py-4 gap-0.5 flex-1 overflow-y-auto">
            <a href={isEn ? '/en' : '/es'} onClick={() => setMobileMenuOpen(false)} className="py-3 px-4 rounded-xl text-[15px] font-medium text-slate-700 hover:text-navy-800 hover:bg-navy-50 transition-all">{isEn ? 'Home' : 'Inicio'}</a>
            <div className="mt-2 mb-1 px-4"><span className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">{isEn ? 'Coverage' : 'Coberturas'}</span></div>
            {(isEn ? [
              { href: '/en/car-insurance', label: 'Car Insurance' },
              { href: '/en/life-insurance', label: 'Life Insurance' },
              { href: '/en/health-insurance', label: 'Health Insurance' },
              { href: '/en/dental-insurance', label: 'Dental Insurance' },
              { href: '/en/pet-insurance', label: 'Pet Insurance' },
              { href: '/en/commercial-auto', label: 'Commercial Auto' },
              { href: '/en/business-insurance', label: 'Business Insurance' },
              { href: '/en/home-auto-bundle', label: 'Home + Auto Bundle' },
            ] : [
              { href: '/es/seguros/auto', label: 'Seguro de Auto' },
              { href: '/es/seguros/vida', label: 'Seguro de Vida' },
              { href: '/es/seguros/salud', label: 'Seguro de Salud' },
              { href: '/es/seguros/dental', label: 'Seguro Dental' },
              { href: '/es/seguros/mascotas', label: 'Seguro de Mascotas' },
              { href: '/es/seguros/auto-comercial', label: 'Auto Comercial' },
              { href: '/es/seguros/comercial', label: 'Seguro Comercial' },
              { href: '/es/seguros/paquete-casa-auto', label: 'Paquete Casa + Auto' },
            ]).map(({ href, label }) => (
              <a key={href} href={href} onClick={() => setMobileMenuOpen(false)} className="py-2.5 px-4 rounded-xl text-sm font-medium text-slate-600 hover:text-navy-800 hover:bg-navy-50 transition-all active:scale-[0.98]">{label}</a>
            ))}
            <a href={`/${lang}/blog`} onClick={() => setMobileMenuOpen(false)} className="mt-2 py-3 px-4 rounded-xl text-[15px] font-medium text-slate-700 hover:text-navy-800 hover:bg-navy-50 transition-all">Blog</a>
          </nav>
          <div className="px-5 pb-8 pt-2 border-t border-slate-100/80">
            <button onClick={() => { setMobileMenuOpen(false); setQuoteOpen(true); }} className="w-full py-3.5 rounded-xl bg-navy-500 text-white text-sm font-bold text-center flex items-center justify-center gap-2 hover:bg-navy-600 transition-all active:scale-[0.98] shadow-lg shadow-navy-500/20">
              {isEn ? 'Get a Free Quote' : 'Cotizar gratis'}
              <ArrowRight weight="bold" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <main className="bg-[#fafbfa] min-h-screen">

        {/* ── Hero ── */}
        <section className="relative w-full min-h-[600px] lg:min-h-[720px] flex flex-col justify-end overflow-hidden">
          {/* Desktop */}
          <video src="/videos/hero2-desktop.mp4" autoPlay muted loop playsInline preload="auto" className="absolute inset-0 w-full h-full object-cover object-center hidden md:block" />
          {/* Mobile */}
          <video src="/videos/hero2-mobile.mp4" autoPlay muted loop playsInline preload="auto" className="absolute inset-0 w-full h-full object-cover object-center md:hidden" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/75 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/30 z-[1]" />
          <div className="relative z-10 w-full px-5 lg:px-10 pb-14 sm:pb-20">
            <div className="max-w-5xl mx-auto flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div className="hidden lg:flex items-center gap-3 text-white/70 text-xs font-light select-none shrink-0">
                <div className="w-5 h-8 rounded-full border border-white/50 flex items-start justify-center pt-1.5"><span className="w-1 h-1.5 bg-white rounded-full animate-bounce" /></div>
                <span className="tracking-wide">Scroll Down</span>
              </div>
              <div className="max-w-2xl text-white lg:text-right">
                <div className="flex flex-wrap gap-2 mb-5 lg:justify-end">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-sm text-xs text-white font-medium">
                    <PawPrint weight="duotone" className="w-3.5 h-3.5" />{c.heroBadge1}
                  </span>
                  {c.heroBadge2 && <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-sm text-xs text-white font-medium">{c.heroBadge2}</span>}
                </div>
                <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-normal tracking-tight leading-[1.06] drop-shadow-sm">
                  {c.heroTitle} <br />
                  {c.heroTitleSpan && <span className="font-sans font-light">{c.heroTitleSpan}</span>}{c.heroTitleSpan ? ' ' : ''}
                  <span className="font-editorial-italic">{c.heroItalic}</span>
                </h1>
                <p className="mt-4 text-white/85 text-sm sm:text-base font-light max-w-lg leading-relaxed lg:ml-auto">{c.heroDesc}</p>
                <div className="mt-6 flex flex-wrap gap-4 items-center lg:justify-end">
                  {geoLoading ? (
                    <div className="h-11 w-52 bg-white/20 animate-pulse rounded-full" />
                  ) : isEligibleState ? (
                    <a href={FETCH_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition-all shadow-lg active:scale-95">
                      <PawPrint weight="fill" className="w-4 h-4 text-[#2d5a35]" />{c.heroCTAEligible}<ArrowRight weight="bold" className="w-4 h-4" />
                    </a>
                  ) : (
                    <button onClick={() => setQuoteOpen(true)} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition-all shadow-lg active:scale-95">
                      <PawPrint weight="fill" className="w-4 h-4 text-[#2d5a35]" />{c.heroCTANotEligible}<ArrowRight weight="bold" className="w-4 h-4" />
                    </button>
                  )}
                  <span className="text-white/60 text-xs font-light">{c.heroSubtext}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats bar — floating tab overlapping hero ── */}
        <section className="relative -mt-8 z-10 pb-4">
          <div className="max-w-4xl mx-auto px-5 lg:px-8">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 px-6 py-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {c.statsBar.map(({ value, label }) => (
                  <div key={label}>
                    <p className="text-2xl font-light text-[#2d5a35] tracking-tight">{value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 3 Features ── */}
        <section className="max-w-5xl mx-auto px-5 lg:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.features.map((f) => {
              const Icon = f.icon;
              return (
              <div key={f.title} className="bg-white rounded-2xl p-7 border border-slate-200/70 shadow-sm border-t-2 border-t-[#3d7a47]">
                <Icon size={28} weight="light" className="text-[#3d7a47] mb-4" />
                <h3 className="font-semibold text-slate-900 text-base mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 font-light leading-relaxed">{f.desc}</p>
              </div>
              );
            })}
          </div>
        </section>

        {/* ── Plans ── */}
        <section className="bg-white border-y border-slate-100">
          <div className="max-w-5xl mx-auto px-5 lg:px-8 py-14 md:py-20">
            <div className="max-w-xl mb-12">
              <h2 className="text-3xl md:text-4xl font-light text-slate-900 tracking-tight mb-3">
                {c.plansTitle}{' '}<span className="font-editorial-italic text-[#3d7a47]">{c.plansItalic}</span>
              </h2>
              <p className="text-sm text-slate-500 font-light">{c.plansSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {c.plans.map((plan) => (
                <div key={plan.name} className={`rounded-2xl p-7 flex flex-col transition-all ${plan.highlight ? 'bg-[#1a3320] text-white shadow-2xl md:scale-[1.02] relative' : 'bg-[#fafbfa] border border-slate-200 text-slate-900'}`}>
                  {plan.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#7db887] text-[#1a3320] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">{c.plansMostPopular}</span>
                  )}
                  <div className="mb-5">
                    <p className={`text-xs font-semibold uppercase tracking-widest mb-2 ${plan.highlight ? 'text-[#7db887]' : 'text-[#3d7a47]'}`}>{plan.name}</p>
                    <div className="flex items-end gap-1 mb-2">
                      <span className={`text-4xl font-light tracking-tight ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>{plan.tier}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${plan.highlight ? 'text-white/60' : 'text-slate-500'}`}>{plan.desc}</p>
                  </div>
                  <ul className="space-y-2.5 flex-1 mb-7">
                    {c.planFeatures.map((label) => (
                      <li key={label} className="flex items-start gap-2.5 text-xs">
                        <span className={`mt-0.5 shrink-0 ${plan.highlight ? 'text-[#7db887]' : 'text-[#3d7a47]'}`}>✓</span>
                        <span className={plan.highlight ? 'text-white/80' : 'text-slate-700'}>{label}</span>
                      </li>
                    ))}
                  </ul>
                  {isEligibleState ? (
                    <a href={FETCH_URL} target="_blank" rel="noopener noreferrer" className={`w-full py-3 rounded-full text-xs font-bold text-center transition-all ${plan.highlight ? 'bg-[#7db887] hover:bg-[#8fc99a] text-[#1a3320]' : 'bg-slate-900 hover:bg-slate-700 text-white'}`}>{plan.cta}</a>
                  ) : (
                    <button onClick={() => setQuoteOpen(true)} className={`w-full py-3 rounded-full text-xs font-bold transition-all ${plan.highlight ? 'bg-[#7db887] hover:bg-[#8fc99a] text-[#1a3320]' : 'bg-slate-900 hover:bg-slate-700 text-white'}`}>{plan.cta}</button>
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 text-center mt-6">*{isEn ? 'Price varies by breed, age, state, deductible, and annual maximum. Subject to Fetch Pet Insurance terms and conditions.' : 'El precio varía según raza, edad, estado, deductible y máximo anual elegido. Sujeto a términos y condiciones de Fetch Pet Insurance.'}</p>
          </div>
        </section>

        {/* ── What's covered ── */}
        <section className="max-w-5xl mx-auto px-5 lg:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-light text-slate-900 tracking-tight mb-4">
                {c.coverageTitle}{' '}<span className="font-editorial-italic text-[#3d7a47]">{c.coverageItalic}</span>
              </h2>
              <p className="text-slate-500 font-light text-sm leading-relaxed mb-8">{c.coverageSubtitle}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {c.coverage.map(({ label }, i) => {
                  const Icon = COVERAGE_ICONS[i] ?? CheckCircle;
                  return (
                    <div key={label} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3.5 border border-slate-100 shadow-sm">
                      <Icon weight="duotone" className="w-5 h-5 text-[#3d7a47] shrink-0" />
                      <span className="text-sm text-slate-700 font-medium leading-snug">{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="bg-[#1a3320] rounded-3xl p-8 text-white">
              <p className="text-xs uppercase tracking-widest text-[#7db887] font-semibold mb-4">{c.howTitle}</p>
              <h3 className="text-2xl font-light leading-tight mb-5">
                {c.howSubtitle}<br /><span className="font-editorial-italic text-[#7db887]">{c.howItalic}</span>
              </h3>
              <div className="space-y-4">
                {c.howSteps.map((text, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-7 h-7 rounded-full bg-[#7db887]/20 border border-[#7db887]/40 flex items-center justify-center shrink-0 text-xs font-bold text-[#7db887]">{i + 1}</div>
                    <p className="text-sm text-white/70 leading-relaxed pt-0.5">{text}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-white/30 mt-6">{c.howDisclaimer}</p>
            </div>
          </div>
        </section>

        {/* ── Cómo cotizar en línea ── */}
        <section className="bg-white border-y border-slate-100">
          <div className="max-w-5xl mx-auto px-5 lg:px-8 py-14 md:py-20">
            <div className="max-w-xl mb-10">
              <h2 className="text-3xl md:text-4xl font-light text-slate-900 tracking-tight mb-3">
                {c.quoteTitle}{' '}<span className="font-editorial-italic text-[#3d7a47]">{c.quoteItalic}</span>
              </h2>
              {isEligibleState ? (
                <p className="text-sm text-slate-500 font-light">{c.quoteEligible()}</p>
              ) : (
                <p className="text-sm text-slate-500 font-light">{c.quoteNotEligible}</p>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {c.quoteSteps.map(({ step, title, desc }) => (
                <div key={step} className="relative bg-[#fafbfa] border border-slate-200 rounded-2xl p-7">
                  <span className="text-5xl font-light text-slate-100 absolute top-5 right-6 select-none">{step}</span>
                  <h3 className="font-semibold text-slate-900 text-base mb-2 relative">{title}</h3>
                  <p className="text-sm text-slate-600 font-light leading-relaxed relative">{desc}</p>
                </div>
              ))}
            </div>
            {!geoLoading && (
              <div className="mt-8 text-center">
                {isEligibleState ? (
                  <a href={FETCH_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a3320] hover:bg-[#2d5a35] text-white font-semibold text-sm transition-all shadow-md">
                    <PawPrint weight="fill" className="w-4 h-4" />{c.quoteBtnEligible}<ArrowRight weight="bold" className="w-4 h-4" />
                  </a>
                ) : (
                  <button onClick={() => setQuoteOpen(true)} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a3320] hover:bg-[#2d5a35] text-white font-semibold text-sm transition-all shadow-md">
                    <PawPrint weight="fill" className="w-4 h-4" />{c.quoteBtnNotEligible}<ArrowRight weight="bold" className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ── Geo-gated CTA ── */}
        <section className="bg-gradient-to-br from-[#1a3320] to-[#2d5a35] text-white">
          <div className="max-w-5xl mx-auto px-5 lg:px-8 py-14 md:py-20">
            <div className="max-w-2xl mx-auto text-center">
              <PawPrint weight="duotone" className="w-12 h-12 text-[#7db887] mx-auto mb-5" />
              {geoLoading ? (
                <>
                  <div className="h-8 w-3/4 bg-white/10 animate-pulse rounded-lg mx-auto mb-4" />
                  <div className="h-4 w-1/2 bg-white/10 animate-pulse rounded mx-auto" />
                </>
              ) : isEligibleState ? (() => {
                const cta = c.quoteCTAEligible();
                return (
                  <>
                    <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">{cta.title}</h2>
                    <p className="text-white/70 font-light mb-8 text-base">{cta.desc}</p>
                    <a href={FETCH_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#7db887] hover:bg-[#8fc99a] text-[#1a3320] font-bold text-sm transition-all shadow-xl hover:-translate-y-0.5">
                      <PawPrint weight="fill" className="w-5 h-5" />{cta.btn}<ArrowRight weight="bold" className="w-4 h-4" />
                    </a>
                    <p className="text-xs text-white/30 mt-4">{c.fetchRedirectNote}</p>
                  </>
                );
              })() : (
                <>
                  <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
                    {c.quoteCTANotEligible.title}{' '}<span className="font-editorial-italic text-[#7db887]">{c.quoteCTANotEligible.titleItalic}</span>
                  </h2>
                  <p className="text-white/70 font-light mb-8 text-base">{c.quoteCTANotEligible.desc}</p>
                  <button onClick={() => setQuoteOpen(true)} className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#7db887] hover:bg-[#8fc99a] text-[#1a3320] font-bold text-sm transition-all shadow-xl hover:-translate-y-0.5">
                    <PawPrint weight="fill" className="w-5 h-5" />{c.quoteCTANotEligible.btn}<ArrowRight weight="bold" className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-white/30 mt-4">{c.noCommit}</p>
                </>
              )}
            </div>
          </div>
        </section>

        {/* ── Why us ── */}
        <section className="max-w-5xl mx-auto px-5 lg:px-8 py-14 md:py-20">
          <h2 className="text-3xl md:text-4xl font-light text-slate-900 tracking-tight mb-10">
            {c.whyTitle}{' '}<span className="font-editorial-italic text-slate-400">{c.whyItalic}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Shield, ...c.whyCards[0] },
              { icon: Lock, ...c.whyCards[1] },
              { icon: Headset, ...c.whyCards[2] },
              { icon: CreditCard, ...c.whyCards[3] },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm">
                <Icon weight="duotone" className="w-6 h-6 text-[#3d7a47] mb-3" />
                <h3 className="font-semibold text-slate-900 text-sm mb-1.5">{title}</h3>
                <p className="text-xs text-slate-500 font-light leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Testimonials ── */}
        <section className="bg-white border-y border-slate-100">
          <div className="max-w-5xl mx-auto px-5 lg:px-8 py-14 md:py-20">
            <h2 className="text-3xl md:text-4xl font-light text-slate-900 tracking-tight mb-10">
              {c.testimonialsTitle}{' '}<span className="font-editorial-italic text-[#3d7a47]">{c.testimonialsItalic}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {c.testimonials.map((t, i) => (
                <div key={i} className="bg-[#fafbfa] rounded-2xl p-6 border border-slate-100">
                  <div className="flex items-center gap-0.5 mb-3">
                    {[...Array(5)].map((_, s) => <Star key={s} weight="fill" className="w-3.5 h-3.5 text-amber-400" />)}
                  </div>
                  <p className="text-sm text-slate-700 font-light leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.location}</p>
                    </div>
                    <span className="text-[10px] font-semibold text-[#3d7a47] bg-[#d1e3d4]/60 px-2 py-1 rounded-full">{t.plan}</span>
                  </div>
                </div>
              ))}
            </div>
            {c.testimonialsNote && <p className="text-xs text-slate-400 mt-5">{c.testimonialsNote}</p>}
          </div>
        </section>


        {/* ── FAQ ── */}
        <section className="max-w-5xl mx-auto px-5 lg:px-8 py-14 md:py-20">
          <h2 className="text-3xl md:text-4xl font-light text-slate-900 tracking-tight mb-10">
            {c.faqTitle}{' '}<span className="font-editorial-italic text-[#3d7a47]">{c.faqItalic}</span>
          </h2>
          <div className="space-y-3 max-w-3xl">
            {c.faq.map((item, i) => (
              <div key={i} className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-6 py-5 text-left">
                  <span className="font-medium text-slate-900 text-sm pr-4">{item.q}</span>
                  <span className={`text-slate-400 text-lg transition-transform duration-200 shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-sm text-slate-600 font-light leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="bg-[#0f1a12] text-white">
          <div className="max-w-5xl mx-auto px-5 lg:px-8 py-10">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
              <div>
                <div className="mb-2"><img src="/logo.png" alt="Maria Fernanda Insurance Consulting" className="h-8 w-auto brightness-0 invert" /></div>
                <p className="text-xs text-slate-400 font-light mb-4">{c.footerTagline}</p>
                <button onClick={() => setQuoteOpen(true)} className="px-4 py-2 rounded-full bg-white hover:bg-slate-100 text-slate-900 text-xs font-semibold transition-all">{c.navBack}</button>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">{c.footerInsurance}</p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1.5">
                  {c.footerLinks.map(({ href, label }) => (
                    <Link key={href} href={`/${lang}${href}`} className="text-xs text-slate-400 hover:text-white transition-colors">{label}</Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="border-t border-slate-800 mt-8 pt-4">
              <p className="text-xs text-slate-500 font-light">{c.footerDisclaimer}</p>
            </div>
          </div>
        </footer>
      </main>

      {/* ── Sticky mobile bottom bar ── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-sm border-t border-slate-200 px-5 py-3 flex items-center justify-between shadow-[0_-4px_24px_rgba(0,0,0,0.08)]">
        <div>
          <p className="text-xs font-bold text-slate-900">{isEn ? 'From $30/mo' : 'Desde $30/mes'}</p>
          <p className="text-[10px] text-slate-500">{isEn ? 'No commitment · No credit check' : 'Sin compromiso · Sin revisión de crédito'}</p>
        </div>
        <button onClick={() => setQuoteOpen(true)} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-emerald-700 text-white text-xs font-bold shadow-sm">
          {isEn ? 'Get a Quote' : 'Cotizar gratis'}
          <ArrowRight weight="bold" className="w-3.5 h-3.5" />
        </button>
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} initialType="Mascotas" />
    </>
  );
}
