import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';

const BASE_URL = 'https://consultingbymf.com';

const SEGUROS_PAGES = [
  { slug: 'auto',              enSlug: 'car-insurance',      priority: 0.9, freq: 'monthly' as const },
  { slug: 'mascotas',          enSlug: 'pet-insurance',      priority: 0.9, freq: 'monthly' as const },
  { slug: 'vida',              enSlug: 'life-insurance',     priority: 0.9, freq: 'monthly' as const },
  { slug: 'salud',             enSlug: 'health-insurance',   priority: 0.9, freq: 'monthly' as const },
  { slug: 'dental',            enSlug: 'dental-insurance',   priority: 0.8, freq: 'monthly' as const },
  { slug: 'auto-comercial',    enSlug: 'commercial-auto',    priority: 0.8, freq: 'monthly' as const },
  { slug: 'comercial',         enSlug: 'business-insurance', priority: 0.8, freq: 'monthly' as const },
  { slug: 'paquete-casa-auto', enSlug: 'home-auto-bundle',   priority: 0.8, freq: 'monthly' as const },
  { slug: 'camiones',           enSlug: 'truck-insurance',    priority: 0.8, freq: 'monthly' as const },
  { slug: 'proteccion-extra',  enSlug: 'extra-protection',   priority: 0.7, freq: 'monthly' as const },
];

// PT blog slug → ES blog slug mapping for hreflang
// PT uses same slugs as ES for routing simplicity
const PT_TO_ES_SLUG: Record<string, string> = {
  'seguro-de-auto-guia-completa': 'seguro-de-auto-guia-completa',
  'seguro-sin-ssn': 'seguro-sin-ssn',
  'seguro-de-vida-para-inmigrantes': 'seguro-de-vida-para-inmigrantes',
  'que-hacer-despues-accidente-auto': 'que-hacer-despues-accidente-auto',
  'seguro-de-inquilinos-renters-insurance': 'seguro-de-inquilinos-renters-insurance',
  'como-ahorrar-seguro-de-auto': 'como-ahorrar-seguro-de-auto',
  'seguro-de-salud-guia-completa': 'seguro-de-salud-guia-completa',
  'seguro-comercial-guia-completa': 'seguro-comercial-guia-completa',
};

// ES blog slug → PT blog slug mapping for hreflang
const ES_TO_PT_SLUG: Record<string, string> = {};
for (const [pt, es] of Object.entries(PT_TO_ES_SLUG)) {
  ES_TO_PT_SLUG[es] = pt;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // ── Páginas de inicio (ES + EN + PT) ─────────────────────────────────────────
  const langAlts = {
    'es-US': `${BASE_URL}/es`,
    'en-US': `${BASE_URL}/en`,
    'pt-BR': `${BASE_URL}/pt`,
    'x-default': `${BASE_URL}/es`,
  };

  const homeEntries: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/es`, lastModified: now, changeFrequency: 'weekly', priority: 1.0, alternates: { languages: langAlts } },
    { url: `${BASE_URL}/en`, lastModified: now, changeFrequency: 'weekly', priority: 0.95, alternates: { languages: langAlts } },
    { url: `${BASE_URL}/pt`, lastModified: now, changeFrequency: 'weekly', priority: 0.85, alternates: { languages: langAlts } },
  ];

  // ── Páginas de seguros (ES + EN + PT) ────────────────────────────────────────
  const segurosEntries: MetadataRoute.Sitemap = SEGUROS_PAGES.flatMap(
    ({ slug, enSlug, priority, freq }) => {
      const alts = {
        'es-US': `${BASE_URL}/es/seguros/${slug}`,
        'en-US': `${BASE_URL}/en/${enSlug}`,
        'pt-BR': `${BASE_URL}/pt/seguros/${slug}`,
        'x-default': `${BASE_URL}/es/seguros/${slug}`,
      };
      return [
        { url: `${BASE_URL}/es/seguros/${slug}`, lastModified: now, changeFrequency: freq, priority, alternates: { languages: alts } },
        { url: `${BASE_URL}/en/${enSlug}`, lastModified: now, changeFrequency: freq, priority: priority - 0.05, alternates: { languages: alts } },
        { url: `${BASE_URL}/pt/seguros/${slug}`, lastModified: now, changeFrequency: freq, priority: priority - 0.1, alternates: { languages: alts } },
      ];
    }
  );

  // ── Blog index (ES + EN + PT) ────────────────────────────────────────────────
  const blogAlts = {
    'es-US': `${BASE_URL}/es/blog`,
    'en-US': `${BASE_URL}/en/blog`,
    'pt-BR': `${BASE_URL}/pt/blog`,
    'x-default': `${BASE_URL}/es/blog`,
  };

  const blogIndexEntries: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/es/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.8, alternates: { languages: blogAlts } },
    { url: `${BASE_URL}/en/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.75, alternates: { languages: blogAlts } },
    { url: `${BASE_URL}/pt/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.7, alternates: { languages: blogAlts } },
  ];

  // ── Blog posts ───────────────────────────────────────────────────────────────
  const esPosts = getAllPosts('es');
  const enPosts = getAllPosts('en');
  const ptPosts = getAllPosts('pt');

  const blogPostEntries: MetadataRoute.Sitemap = [
    ...esPosts.map((p) => {
      const enSlug = p.translationSlug ?? p.slug;
      const ptSlug = ES_TO_PT_SLUG[p.slug] ?? p.slug;
      return {
        url: `${BASE_URL}/es/blog/${p.slug}`,
        lastModified: new Date(p.date + 'T12:00:00'),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        alternates: {
          languages: {
            'es-US': `${BASE_URL}/es/blog/${p.slug}`,
            'en-US': `${BASE_URL}/en/blog/${enSlug}`,
            'pt-BR': `${BASE_URL}/pt/blog/${ptSlug}`,
            'x-default': `${BASE_URL}/es/blog/${p.slug}`,
          },
        },
      };
    }),
    ...enPosts.map((p) => {
      const esSlug = p.translationSlug ?? p.slug;
      const ptSlug = ES_TO_PT_SLUG[esSlug] ?? esSlug;
      return {
        url: `${BASE_URL}/en/blog/${p.slug}`,
        lastModified: new Date(p.date + 'T12:00:00'),
        changeFrequency: 'monthly' as const,
        priority: 0.65,
        alternates: {
          languages: {
            'es-US': `${BASE_URL}/es/blog/${esSlug}`,
            'en-US': `${BASE_URL}/en/blog/${p.slug}`,
            'pt-BR': `${BASE_URL}/pt/blog/${ptSlug}`,
            'x-default': `${BASE_URL}/es/blog/${esSlug}`,
          },
        },
      };
    }),
    ...ptPosts.map((p) => {
      const esSlug = PT_TO_ES_SLUG[p.slug] ?? p.translationSlug ?? p.slug;
      const enPost = esPosts.find((ep) => ep.slug === esSlug);
      const enSlug = enPost?.translationSlug ?? esSlug;
      return {
        url: `${BASE_URL}/pt/blog/${p.slug}`,
        lastModified: new Date(p.date + 'T12:00:00'),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
        alternates: {
          languages: {
            'es-US': `${BASE_URL}/es/blog/${esSlug}`,
            'en-US': `${BASE_URL}/en/blog/${enSlug}`,
            'pt-BR': `${BASE_URL}/pt/blog/${p.slug}`,
            'x-default': `${BASE_URL}/es/blog/${esSlug}`,
          },
        },
      };
    }),
  ];

  return [
    ...homeEntries,
    ...segurosEntries,
    ...blogIndexEntries,
    ...blogPostEntries,
  ];
}
