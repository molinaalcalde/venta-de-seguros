'use client';
import InsurancePage, { type InsurancePageConfig } from '@/components/InsurancePage';
import { TruckTrailer, ShieldCheck, Handshake, Package } from '@phosphor-icons/react';

/* ════════════════════════════════════════════════════════════════════════
   SEGURO DE CAMIONES COMERCIALES — ES
   Copy basado en dolores reales documentados:
   - Cargo dañada/robada y reclamos denegados (40-60% denial rate)
   - Nuclear verdicts ($51M mediana 2024)
   - Primas de autoridad nueva ($15K-$25K primer año)
   - Agentes que desaparecen post-venta
   - Downtime sin cobertura de ingreso perdido
   - Bait-and-switch en cotizaciones
   ════════════════════════════════════════════════════════════════════════ */

const configEs: InsurancePageConfig = {
  quoteType: 'Camiones',
  badgeIcon: TruckTrailer,
  badge: 'Owner-operators · Flotas · Autoridad nueva · Cargo · Liability · Cotización gratis',
  heroLine1: 'Seguro para Camiones Comerciales',
  heroItalic: 'tu carga, tu camión y tu negocio dependen de la póliza correcta',
  heroSubtitle: 'Un reclamo de cargo denegado puede costarte la carga completa. Un accidente sin cobertura suficiente puede significar una demanda millonaria. Y si tu agente no contesta cuando lo necesitas, estás solo. Comparamos aseguradoras especializadas en trucking para que tengas la cobertura que tu operación realmente necesita, sujeto a términos y condiciones de cada póliza.',
  trustBadges: ['Owner-operators y flotas', 'Autoridad nueva aceptada', 'Aseguradoras especializadas en trucking', 'Cotización gratis'],
  priceFrom: '',

  eligibilityTitle: 'Si tu camión mueve carga, necesita cobertura de camión',
  eligibilityText: 'Una póliza de auto comercial estándar no cubre las necesidades de un camión de carga. El FMCSA exige mínimos de seguro según el tipo de operación, y una póliza incorrecta puede costarte tu autoridad.',
  eligibilityItems: [
    'Owner-operators con autoridad propia (MC/DOT activo)',
    'Owner-operators leased a un carrier',
    'Flotas de 2 o más camiones comerciales',
    'Carriers con autoridad nueva (menos de 2 años)',
    'Operadores de carga general, refrigerada, flatbed, hazmat o tanker',
    'Hot shot, dump trucks y operaciones especializadas',
  ],

  features: [
    {
      icon: Package,
      title: '¿Qué pasa con tu carga si algo sale mal en la ruta?',
      desc: 'Si la carga se daña, se roba o se pierde, tu cliente va a preguntar quién paga. La respuesta depende de tu póliza de cargo. El seguro de cargo cubre la mercancía mientras está bajo tu responsabilidad. Pero hay exclusiones que muchos operadores no conocen: robo de trailer desatendido, daño por carga mal asegurada, o mercancía perecedera sin cobertura de reefer breakdown. Si transportas carga refrigerada, necesitas cargo Y cobertura de falla mecánica del reefer. Son dos pólizas distintas. Revisamos cada detalle para que no descubras un vacío cuando ya es tarde.',
    },
    {
      icon: ShieldCheck,
      title: 'Un accidente de camión puede terminar en una demanda de millones',
      desc: 'En 2024, la mediana de veredictos contra carriers superó los $50 millones. Los abogados de lesiones llaman a los camiones "alcancías con 18 ruedas." El mínimo del FMCSA es $750,000 en responsabilidad. Si el veredicto es mayor, la diferencia sale de tu bolsillo o de tu negocio. No todos los operadores necesitan el mismo nivel de cobertura, pero sí necesitan que alguien les explique los riesgos reales según su tipo de carga, sus rutas y su operación. Eso es lo que hacemos antes de cotizar.',
    },
    {
      icon: Handshake,
      title: 'Tu agente debería conocer trucking, no solo vender pólizas',
      desc: 'El reclamo más común de los operadores de camiones es que su agente no entiende la industria. Les sugiere coberturas que no aplican, no responde cuando necesitan un COI urgente, y desaparece después de la venta. Nosotros comparamos aseguradoras que se especializan en trucking. Sabemos la diferencia entre bobtail y non-trucking liability. Entendemos qué cubre el carrier cuando estás leased y qué tienes que cubrir tú. Y cuando tienes un reclamo, estamos disponibles para ayudarte a disputarlo si es necesario.',
    },
  ],

  featuresHeading: {
    label: 'Por qué importa',
    title: 'Las preocupaciones reales',
    italic: 'de quien opera un camión',
    subtitle: 'No son frases de marketing. Son situaciones que pasan todos los días en la carretera.',
  },

  coverageItems: [
    'Responsabilidad civil (liability) según requisitos FMCSA',
    'Seguro de cargo / Motor Truck Cargo',
    'Daño físico al camión y al trailer (physical damage)',
    'Bobtail / Non-trucking liability',
    'Cobertura de reefer breakdown para carga refrigerada',
    'Downtime / ingreso perdido cuando el camión no puede operar',
    'Hired and non-owned auto',
    'Trailer interchange',
    'General liability para tu operación',
    'Workers compensation para conductores empleados',
    'Cobertura de cargo adicional para cargas de alto valor',
    'Certificado de Seguro (COI) disponible',
  ],

  industrySections: [
    {
      emoji: '🚛',
      industry: 'Owner-operators con autoridad propia',
      highlight: 'Tu autoridad depende de tener el seguro correcto',
      coverages: [
        'Liability, cargo y physical damage en un solo paquete',
        'Si tu seguro vence, el FMCSA puede revocar tu autoridad automáticamente',
        'Revisión anual para evitar sorpresas en la renovación',
      ],
    },
    {
      emoji: '📋',
      industry: 'Autoridad nueva (primeros 2 años)',
      highlight: 'Las primas bajan cuando tienes historial limpio',
      coverages: [
        'Acceso a aseguradoras que aceptan carriers sin historial',
        'Orientación sobre los requisitos FMCSA, BMC-91 y BOC-3',
        'Después de 12 meses limpios, las primas suelen bajar significativamente',
      ],
    },
    {
      emoji: '🔗',
      industry: 'Owner-operators leased a un carrier',
      highlight: 'El carrier no cubre todo. Hay vacíos que son tu responsabilidad.',
      coverages: [
        'Non-trucking liability para cuando no estás bajo despacho',
        'Physical damage para TU camión (el carrier asegura su carga, no tu equipo)',
        'Occupational accident insurance si eres contratista independiente',
      ],
    },
    {
      emoji: '❄️',
      industry: 'Carga refrigerada / Reefer',
      highlight: 'Si el reefer falla, el cargo estándar no cubre la mercancía',
      coverages: [
        'Motor truck cargo + reefer breakdown como coberturas separadas',
        'Cubre mercancía perecedera si la refrigeración falla mecánicamente',
        'Registros de mantenimiento del reefer pueden ser clave para un reclamo exitoso',
      ],
    },
    {
      emoji: '🏗️',
      industry: 'Dump trucks, flatbeds y carga pesada',
      highlight: 'Operaciones especializadas necesitan coberturas específicas',
      coverages: [
        'Liability adecuada para vehículos pesados y carga oversize',
        'Cobertura para equipo adicional (grúas, rampas, herramientas)',
        'Workers comp para operadores y ayudantes',
      ],
    },
    {
      emoji: '⚠️',
      industry: 'Hazmat y materiales regulados',
      highlight: 'El mínimo de liability sube a $1M o $5M según el material',
      coverages: [
        'Liability de $1M a $5M según el tipo de material transportado',
        'Requisitos específicos del FMCSA para transportistas de hazmat',
        'Cobertura de derrames y limpieza ambiental (pollution liability)',
      ],
    },
  ],

  agentComparison: {
    heading: 'Agente independiente vs.',
    headingItalic: 'contratar directo con una aseguradora',
    independentLabel: 'Agente independiente',
    directLabel: 'Directo con aseguradora',
    rows: [
      { independent: 'Compara múltiples aseguradoras especializadas en trucking', direct: 'Solo ves las opciones de esa compañía' },
      { independent: 'Te explica qué cubre cada póliza y qué NO cubre', direct: 'Te vende un paquete estándar' },
      { independent: 'Revisa tu cobertura cada año antes de la renovación', direct: 'Te renueva automáticamente, a veces con aumento' },
      { independent: 'Disponible cuando tienes un reclamo o necesitas un COI', direct: 'Te conecta con un call center' },
      { independent: 'Entiende la diferencia entre bobtail, NTL y cargo', direct: 'Puede no conocer las necesidades específicas de trucking' },
    ],
    trustLine: 'Mismo costo. La diferencia es tener a alguien que conoce tu industria en tu esquina.',
  },

  stats: [
    { value: '$37.2B', label: 'Mercado de seguros de camiones en EE.UU.', source: 'IBISWorld 2024' },
    { value: '130K+', label: 'Nuevos carriers obtienen autoridad cada año', source: 'FMCSA 2024' },
    { value: '40-60%', label: 'Reclamos de cargo son denegados en la industria', source: 'Industry average' },
  ],

  steps: [
    {
      title: 'Cuéntanos sobre tu operación',
      desc: 'Tipo de camión, tipo de carga, rutas principales, si tienes autoridad propia o estás leased. Con esa información sabemos exactamente qué coberturas necesitas y cuáles no.',
    },
    {
      title: 'Comparamos aseguradoras especializadas en trucking',
      desc: 'No todas las aseguradoras aceptan todos los tipos de operación. Encontramos las que se especializan en tu tipo de camión, tu carga y tu situación. Cada caso es diferente.',
    },
    {
      title: 'Cobertura activa y un agente que sigue contigo',
      desc: 'No desaparecemos después de la venta. Si necesitas un COI, si tienes un reclamo, si tu prima sube en la renovación, nos llamas directamente. Revisamos tu póliza cada año para asegurarnos de que sigue siendo la correcta.',
    },
  ],

  testimonials: [
    {
      name: 'Roberto M.',
      location: 'Dallas, Texas',
      text: 'Empecé con autoridad nueva y me estaban cobrando más de lo que esperaba. Mi agente me explicó que después de 12 meses limpios podía renegociar. En la renovación, bajamos la prima significativamente. Nadie me había explicado eso antes.',
    },
    {
      name: 'Luis G.',
      location: 'Los Angeles, California',
      text: 'Transporto carga refrigerada y no sabía que mi póliza de cargo no cubría falla del reefer. Si la refrigeración se descompone y la mercancía se pierde, es otro seguro aparte. Mi agente lo detectó antes de que pasara algo. Eso me ahorró un problema serio.',
    },
    {
      name: 'James K.',
      location: 'Jacksonville, Florida',
      text: 'I had a cargo claim denied because the trailer was unattended overnight. My agent helped me dispute it and walked me through every document they needed. It took a few weeks but the claim was paid. I would not have known how to handle that alone.',
    },
  ],

  faq: [
    {
      q: '¿Qué seguro necesito para operar un camión comercial en Estados Unidos?',
      a: 'Depende de tu tipo de operación. Como mínimo, el FMCSA requiere seguro de responsabilidad civil (liability) de $750,000 para carga general, $1,000,000 para petróleo y commodities regulados, y hasta $5,000,000 para hazmat. Además necesitas seguro de cargo (motor truck cargo) que cubra la mercancía que transportas, y physical damage si quieres cubrir tu propio camión y trailer. Si estás leased a un carrier, el carrier provee liability y cargo durante despacho, pero necesitas non-trucking liability y physical damage por tu cuenta. Cada situación es diferente y revisamos caso por caso.',
    },
    {
      q: '¿Qué pasa si mi carga se daña o se roba durante el transporte?',
      a: 'Tu póliza de motor truck cargo cubre la mercancía mientras está bajo tu responsabilidad, sujeto a los términos de la póliza. Pero hay exclusiones comunes: robo de trailer desatendido, daño por carga mal asegurada, mercancía perecedera sin cobertura de reefer breakdown, y documentación incompleta (sin fotos, sin Bill of Lading firmado). La tasa de denegación de reclamos de cargo en la industria está entre el 40% y el 60%. La diferencia entre un reclamo aprobado y uno denegado muchas veces es la documentación y tener la cobertura correcta desde el inicio.',
    },
    {
      q: '¿Cuánto cuesta el seguro para un camión comercial?',
      a: 'Varía según el tipo de operación, el tipo de carga, las rutas, el historial del conductor y si tienes autoridad nueva o establecida. Los carriers con autoridad nueva pagan más los primeros dos años porque no tienen historial bajo su propio MC. Después de 12 meses de operación limpia, las primas suelen bajar. No damos cifras genéricas porque cada operación es distinta. Lo que sí hacemos es comparar aseguradoras especializadas en trucking para encontrar la mejor opción para tu caso específico.',
    },
    {
      q: '¿Qué es non-trucking liability (bobtail) y lo necesito?',
      a: 'Non-trucking liability (NTL) cubre tu camión cuando NO estás bajo despacho del carrier al que estás leased. Por ejemplo, cuando vas a cargar combustible, cuando regresas a casa, o cuando usas el camión para asuntos personales. El carrier solo te cubre durante despacho activo. Todo lo demás es tu responsabilidad. Si estás leased a un carrier, NTL es una cobertura esencial. Bobtail es un término similar pero técnicamente cubre cuando manejas sin trailer. Tu agente te explica cuál aplica a tu situación.',
    },
    {
      q: '¿Qué pasa si tengo un accidente y la demanda supera mi límite de cobertura?',
      a: 'La diferencia entre tu límite de cobertura y el monto del veredicto puede salir de tus activos personales y de tu negocio. En 2024, la mediana de los veredictos grandes contra carriers fue de más de $50 millones, mientras que el mínimo del FMCSA es $750,000. Una póliza umbrella o excess liability puede agregar cobertura adicional sobre tu póliza base. No todos los operadores necesitan el mismo nivel, pero es importante entender el riesgo real según tu tipo de carga y tus rutas.',
    },
    {
      q: '¿Qué es reefer breakdown coverage y por qué la necesito si transporto carga refrigerada?',
      a: 'El seguro de cargo estándar (motor truck cargo) generalmente excluye pérdida de mercancía por falla mecánica de la unidad de refrigeración. Si el reefer se descompone y la carga perecedera se pierde, tu póliza de cargo regular puede denegar el reclamo. Reefer breakdown coverage es una póliza separada que cubre exactamente ese escenario. Si transportas alimentos, productos farmacéuticos o cualquier carga que requiera temperatura controlada, necesitas ambas coberturas: cargo Y reefer breakdown.',
    },
    {
      q: '¿Tengo autoridad nueva y las primas son muy altas. Van a bajar?',
      a: 'Sí, en la mayoría de los casos. Los carriers con menos de 2 años de historial bajo su propio MC pagan un recargo de nuevo carrier porque no tienen datos de seguridad con el FMCSA. Después de 12 meses de operación limpia (sin accidentes, sin violaciones), la mayoría de las aseguradoras reduce significativamente el recargo. En el segundo año, el recargo suele reducirse a la mitad. Para el tercer año, con 24 meses de datos CSA, las tarifas se estabilizan. Revisamos tu póliza antes de cada renovación para negociar mejores tarifas cuando tu historial lo permite.',
    },
    {
      q: '¿Puedo perder mi autoridad si mi seguro vence o se cancela?',
      a: 'Sí. Si tu aseguradora presenta un aviso de cancelación BMC-35 al FMCSA, tu autoridad de operación se revoca automáticamente en la fecha de cancelación. Las multas por operar sin seguro pueden llegar hasta $21,114 por día, además de órdenes de fuera de servicio. Reinstalar tu autoridad requiere conseguir nuevo seguro, nuevo filing, y puede tomar varios días hábiles donde no puedes operar. Es una de las razones por las que revisamos tu póliza ANTES de que venza, no después.',
    },
    {
      q: '¿Qué coberturas necesito si estoy leased a un carrier vs. si tengo autoridad propia?',
      a: 'Si estás leased a un carrier, el carrier generalmente provee liability y cargo mientras estás bajo despacho activo. Tú necesitas: non-trucking liability (para cuando no estás bajo despacho), physical damage (para tu propio camión, que el carrier NO asegura), y occupational accident insurance (porque como contratista independiente normalmente no calificas para workers comp del carrier). Si tienes autoridad propia, necesitas todo: liability completa, cargo, physical damage, y posiblemente general liability, workers comp si tienes empleados, y hired/non-owned auto.',
    },
    {
      q: '¿Qué cubre el seguro de downtime si mi camión no puede operar?',
      a: 'El seguro de downtime (también llamado loss of income o loss of use) paga una cantidad diaria cuando tu camión no puede operar por un siniestro cubierto. La mayoría de las pólizas tienen un período de espera de 24 a 72 horas antes de empezar a pagar, y un máximo de 30 días por siniestro. Es una cobertura adicional que no viene incluida en la póliza estándar. Para un owner-operator que depende de un solo camión, perder días de trabajo puede significar no poder cubrir el pago del camión, el seguro y los gastos fijos.',
    },
  ],

  ctaTitle: 'Tu camión es tu negocio',
  ctaItalic: 'el seguro correcto lo mantiene en la carretera',
  ctaSubtitle: 'Owner-operators, flotas, autoridad nueva. Revisión sin compromiso.',
  ctaButton: 'Cotizar gratis',
  theme: 'slate',
  schema: {
    description: 'Seguro de camiones comerciales en Estados Unidos. Owner-operators, flotas, autoridad nueva. Liability, cargo, physical damage, bobtail, reefer breakdown. Agente independiente compara aseguradoras especializadas en trucking. Sujeto a términos y condiciones.',
  },
};

/* ════════════════════════════════════════════════════════════════════════
   COMMERCIAL TRUCK INSURANCE — EN
   ════════════════════════════════════════════════════════════════════════ */

const configEn: InsurancePageConfig = {
  quoteType: 'Camiones',
  badgeIcon: TruckTrailer,
  badge: 'Owner-operators · Fleets · New authority · Cargo · Liability · Free quote',
  heroLine1: 'Commercial Truck Insurance',
  heroItalic: 'your cargo, your rig, and your business depend on the right policy',
  heroSubtitle: 'A denied cargo claim can cost you the entire load. An accident without enough coverage can mean a lawsuit that exceeds your policy limits. And if your agent does not answer when you need them, you are on your own. We compare carriers that specialize in trucking so you get the coverage your operation actually needs. Subject to policy terms and conditions.',
  trustBadges: ['Owner-operators and fleets', 'New authority accepted', 'Trucking-specialized carriers', 'Free quote'],
  priceFrom: '',

  eligibilityTitle: 'If your truck hauls freight, it needs trucking coverage',
  eligibilityText: 'A standard commercial auto policy does not cover the needs of a trucking operation. FMCSA mandates minimum insurance requirements by operation type, and the wrong policy can cost you your authority.',
  eligibilityItems: [
    'Owner-operators with their own authority (active MC/DOT)',
    'Owner-operators leased to a carrier',
    'Fleets of 2 or more commercial trucks',
    'New authority carriers (less than 2 years)',
    'General freight, refrigerated, flatbed, hazmat, and tanker operators',
    'Hot shot, dump trucks, and specialized operations',
  ],

  features: [
    {
      icon: Package,
      title: 'What happens to your cargo if something goes wrong on the road?',
      desc: 'If cargo is damaged, stolen, or lost, your customer will ask who pays. The answer depends on your cargo policy. Motor truck cargo insurance covers freight while it is in your possession. But there are exclusions most operators do not know about: theft from an unattended trailer, damage from improper loading, or perishable goods without reefer breakdown coverage. If you haul refrigerated freight, you need cargo AND reefer breakdown coverage. Those are two separate policies. We review every detail so you do not discover a gap when it is too late.',
    },
    {
      icon: ShieldCheck,
      title: 'A truck accident can end in a multi-million dollar lawsuit',
      desc: 'In 2024, the median nuclear verdict against carriers exceeded $50 million. Trial lawyers call trucks "piggy banks with 18 wheels." The FMCSA minimum is $750,000 in liability. If the verdict exceeds your coverage, the difference comes out of your pocket or your business. Not every operator needs the same level of coverage, but every operator needs someone who explains the real risks based on their cargo, their routes, and their operation. That is what we do before we quote.',
    },
    {
      icon: Handshake,
      title: 'Your agent should understand trucking, not just sell policies',
      desc: 'The most common complaint from trucking operators is that their agent does not understand the industry. They suggest coverages that do not apply, they do not respond when you need a COI urgently, and they disappear after the sale. We compare carriers that specialize in trucking. We know the difference between bobtail and non-trucking liability. We understand what the carrier covers when you are leased and what you need to cover yourself. And when you have a claim, we are available to help you dispute it if needed.',
    },
  ],

  featuresHeading: {
    label: 'Why it matters',
    title: 'The real concerns',
    italic: 'of anyone who operates a truck',
    subtitle: 'These are not marketing phrases. These are situations that happen every day on the road.',
  },

  coverageItems: [
    'Liability coverage per FMCSA requirements',
    'Motor Truck Cargo insurance',
    'Physical damage for truck and trailer',
    'Bobtail / Non-trucking liability',
    'Reefer breakdown coverage for refrigerated freight',
    'Downtime / loss of income when the truck cannot operate',
    'Hired and non-owned auto',
    'Trailer interchange',
    'General liability for your operation',
    'Workers compensation for employed drivers',
    'Excess cargo coverage for high-value loads',
    'Certificate of Insurance (COI) available',
  ],

  industrySections: [
    {
      emoji: '🚛',
      industry: 'Owner-operators with own authority',
      highlight: 'Your authority depends on having the right insurance',
      coverages: [
        'Liability, cargo, and physical damage in one package',
        'If your insurance lapses, FMCSA can revoke your authority automatically',
        'Annual review to avoid surprises at renewal',
      ],
    },
    {
      emoji: '📋',
      industry: 'New authority (first 2 years)',
      highlight: 'Premiums drop once you build a clean record',
      coverages: [
        'Access to carriers that accept new-venture trucking operations',
        'Guidance on FMCSA requirements, BMC-91, and BOC-3 filings',
        'After 12 clean months, premiums typically decrease significantly',
      ],
    },
    {
      emoji: '🔗',
      industry: 'Owner-operators leased to a carrier',
      highlight: 'The carrier does not cover everything. Some gaps are your responsibility.',
      coverages: [
        'Non-trucking liability for when you are not under dispatch',
        'Physical damage for YOUR truck (the carrier insures their freight, not your equipment)',
        'Occupational accident insurance if you are an independent contractor',
      ],
    },
    {
      emoji: '❄️',
      industry: 'Refrigerated freight / Reefer',
      highlight: 'If the reefer fails, standard cargo does not cover the goods',
      coverages: [
        'Motor truck cargo + reefer breakdown as separate coverages',
        'Covers perishable goods when the refrigeration unit fails mechanically',
        'Reefer maintenance records can be key to a successful claim',
      ],
    },
    {
      emoji: '🏗️',
      industry: 'Dump trucks, flatbeds, and heavy haul',
      highlight: 'Specialized operations need specific coverages',
      coverages: [
        'Adequate liability for heavy vehicles and oversize loads',
        'Coverage for additional equipment (cranes, ramps, tools)',
        'Workers comp for operators and helpers',
      ],
    },
    {
      emoji: '⚠️',
      industry: 'Hazmat and regulated materials',
      highlight: 'Liability minimums increase to $1M or $5M depending on the material',
      coverages: [
        'Liability from $1M to $5M depending on the type of material transported',
        'FMCSA-specific requirements for hazmat carriers',
        'Pollution liability and environmental cleanup coverage',
      ],
    },
  ],

  agentComparison: {
    heading: 'Independent agent vs.',
    headingItalic: 'buying direct from one carrier',
    independentLabel: 'Independent agent',
    directLabel: 'Direct with carrier',
    rows: [
      { independent: 'Compares multiple carriers that specialize in trucking', direct: 'You only see that company\'s options' },
      { independent: 'Explains what each policy covers and what it does NOT', direct: 'Sells a standard package' },
      { independent: 'Reviews your coverage every year before renewal', direct: 'Auto-renews, sometimes with increases' },
      { independent: 'Available when you have a claim or need a COI', direct: 'Connects you to a call center' },
      { independent: 'Knows the difference between bobtail, NTL, and cargo', direct: 'May not know trucking-specific needs' },
    ],
    trustLine: 'Same cost. The difference is having someone who knows your industry in your corner.',
  },

  stats: [
    { value: '$37.2B', label: 'US commercial truck insurance market', source: 'IBISWorld 2024' },
    { value: '130K+', label: 'New carriers get authority every year', source: 'FMCSA 2024' },
    { value: '40-60%', label: 'Cargo claims are denied industry-wide', source: 'Industry average' },
  ],

  steps: [
    {
      title: 'Tell us about your operation',
      desc: 'Truck type, cargo type, main routes, whether you have your own authority or are leased. With that information we know exactly what coverages you need and which ones you do not.',
    },
    {
      title: 'We compare carriers that specialize in trucking',
      desc: 'Not every carrier accepts every type of operation. We find the ones that specialize in your truck type, your cargo, and your situation. Every case is different.',
    },
    {
      title: 'Coverage active and an agent who stays with you',
      desc: 'We do not disappear after the sale. If you need a COI, if you have a claim, if your premium goes up at renewal, you call us directly. We review your policy every year to make sure it is still the right one.',
    },
  ],

  testimonials: [
    {
      name: 'Roberto M.',
      location: 'Dallas, Texas',
      text: 'I started with new authority and the premiums were higher than I expected. My agent explained that after 12 clean months I could renegotiate. At renewal, we lowered the premium significantly. Nobody had explained that to me before.',
    },
    {
      name: 'Luis G.',
      location: 'Los Angeles, California',
      text: 'I haul refrigerated freight and did not know my cargo policy did not cover reefer mechanical failure. If the refrigeration breaks down and the goods are lost, that is a separate policy. My agent caught that before anything happened. That saved me from a serious problem.',
    },
    {
      name: 'James K.',
      location: 'Jacksonville, Florida',
      text: 'I had a cargo claim denied because the trailer was unattended overnight. My agent helped me dispute it and walked me through every document they needed. It took a few weeks but the claim was paid. I would not have known how to handle that alone.',
    },
  ],

  faq: [
    {
      q: 'What insurance do I need to operate a commercial truck in the United States?',
      a: 'It depends on your type of operation. At minimum, FMCSA requires liability insurance of $750,000 for general freight, $1,000,000 for oil and regulated commodities, and up to $5,000,000 for hazmat. You also need motor truck cargo insurance covering the goods you transport, and physical damage coverage if you want to insure your own truck and trailer. If you are leased to a carrier, the carrier provides liability and cargo while under dispatch, but you need non-trucking liability and physical damage on your own. Every situation is different and we review each case individually.',
    },
    {
      q: 'What happens if my cargo is damaged or stolen during transport?',
      a: 'Your motor truck cargo policy covers freight while it is in your possession, subject to the policy terms. But there are common exclusions: theft from an unattended trailer, damage from improper loading, perishable goods without reefer breakdown coverage, and incomplete documentation (no photos, no signed Bill of Lading). The industry-wide cargo claim denial rate is between 40% and 60%. The difference between an approved claim and a denied one is often the documentation and having the right coverage from the start.',
    },
    {
      q: 'How much does commercial truck insurance cost?',
      a: 'It varies by operation type, cargo type, routes, driver history, and whether you have new or established authority. New authority carriers pay more in the first two years because they have no safety history under their own MC. After 12 months of clean operation, premiums typically decrease. We do not give generic numbers because every operation is different. What we do is compare trucking-specialized carriers to find the best option for your specific case.',
    },
    {
      q: 'What is non-trucking liability (bobtail) and do I need it?',
      a: 'Non-trucking liability (NTL) covers your truck when you are NOT under dispatch from the carrier you are leased to. For example, when fueling up, driving home, or using the truck for personal purposes. The carrier only covers you during active dispatch. Everything else is your responsibility. If you are leased to a carrier, NTL is essential coverage. Bobtail is a similar term but technically covers driving without a trailer. Your agent explains which one applies to your situation.',
    },
    {
      q: 'What if I have an accident and the lawsuit exceeds my coverage limit?',
      a: 'The difference between your coverage limit and the verdict amount can come out of your personal assets and your business. In 2024, the median large verdict against carriers exceeded $50 million, while the FMCSA minimum is $750,000. An umbrella or excess liability policy can add coverage on top of your base policy. Not every operator needs the same level, but it is important to understand the real risk based on your cargo type and routes.',
    },
    {
      q: 'What is reefer breakdown coverage and why do I need it for refrigerated freight?',
      a: 'Standard motor truck cargo insurance generally excludes loss of goods due to mechanical failure of the refrigeration unit. If the reefer breaks down and perishable cargo is lost, your regular cargo policy may deny the claim. Reefer breakdown coverage is a separate policy that covers exactly that scenario. If you haul food, pharmaceuticals, or any temperature-controlled freight, you need both coverages: cargo AND reefer breakdown.',
    },
    {
      q: 'I have new authority and premiums are very high. Will they go down?',
      a: 'Yes, in most cases. Carriers with less than 2 years of history under their own MC pay a new-venture surcharge because they have no safety data with FMCSA. After 12 months of clean operation (no accidents, no violations), most carriers reduce the surcharge significantly. By year two, the surcharge typically drops by half. By year three, with 24 months of CSA data, rates stabilize. We review your policy before each renewal to negotiate better rates when your record allows it.',
    },
    {
      q: 'Can I lose my authority if my insurance lapses or is canceled?',
      a: 'Yes. If your insurer files a BMC-35 cancellation notice with FMCSA, your operating authority is revoked automatically on the cancellation date. Penalties for operating without insurance can reach $21,114 per day, plus out-of-service orders. Reinstating your authority requires getting new insurance, new filing, and can take several business days during which you cannot operate. That is one reason we review your policy BEFORE it expires, not after.',
    },
    {
      q: 'What coverages do I need if I am leased to a carrier vs. having my own authority?',
      a: 'If you are leased to a carrier, the carrier generally provides liability and cargo while you are under active dispatch. You need: non-trucking liability (for when you are not under dispatch), physical damage (for your own truck, which the carrier does NOT insure), and occupational accident insurance (because as an independent contractor you typically do not qualify for the carrier\'s workers comp). If you have your own authority, you need everything: full liability, cargo, physical damage, and possibly general liability, workers comp if you have employees, and hired/non-owned auto.',
    },
    {
      q: 'What does downtime insurance cover if my truck cannot operate?',
      a: 'Downtime insurance (also called loss of income or loss of use) pays a daily amount when your truck cannot operate due to a covered loss. Most policies have a waiting period of 24 to 72 hours before payments begin, and a maximum of 30 days per claim. It is an add-on coverage not included in the standard policy. For an owner-operator who depends on a single truck, losing days of work can mean not being able to cover the truck payment, insurance, and fixed expenses.',
    },
  ],

  ctaTitle: 'Your truck is your business',
  ctaItalic: 'the right insurance keeps it on the road',
  ctaSubtitle: 'Owner-operators, fleets, new authority. No-obligation review.',
  ctaButton: 'Get a free quote',
  theme: 'slate',
  schema: {
    description: 'Commercial truck insurance in the United States. Owner-operators, fleets, new authority. Liability, cargo, physical damage, bobtail, reefer breakdown. Independent agent compares trucking-specialized carriers. Subject to terms and conditions.',
  },
};

export default function CamionesPage({ params }: { params: { lang: string } }) {
  const config = params.lang === 'en' ? configEn : configEs;
  return <InsurancePage config={config} lang={params.lang} />;
}
