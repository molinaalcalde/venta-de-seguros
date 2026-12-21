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
  { slug: 'proteccion-extra',  enSlug: 'extra-protection',   priority: 0.7, freq: 'monthly' as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // ── Páginas de inicio ────────────────────────────────────────────────────────
  const homeEntries: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/es`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          'es-US': `${BASE_URL}/es`,
          'en-US': `${BASE_URL}/en`,
          'x-default': `${BASE_URL}/es`,
        },
      },
    },
    {
      url: `${BASE_URL}/en`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
      alternates: {
        languages: {
          'es-US': `${BASE_URL}/es`,
          'en-US': `${BASE_URL}/en`,
          'x-default': `${BASE_URL}/es`,
        },
      },
    },
  ];

  // ── Páginas de seguros (español + inglés con slug traducido) ──────────────────
  const segurosEntries: MetadataRoute.Sitemap = SEGUROS_PAGES.flatMap(
    ({ slug, enSlug, priority, freq }) => [
      // Versión en español
      {
        url: `${BASE_URL}/es/seguros/${slug}`,
        lastModified: now,
        changeFrequency: freq,
        priority,
        alternates: {
          languages: {
            'es-US': `${BASE_URL}/es/seguros/${slug}`,
            'en-US': `${BASE_URL}/en/${enSlug}`,
            'x-default': `${BASE_URL}/es/seguros/${slug}`,
          },
        },
      },
      // Versión en inglés (slug traducido)
      {
        url: `${BASE_URL}/en/${enSlug}`,
        lastModified: now,
        changeFrequency: freq,
        priority: priority - 0.05,
        alternates: {
          languages: {
            'es-US': `${BASE_URL}/es/seguros/${slug}`,
            'en-US': `${BASE_URL}/en/${enSlug}`,
            'x-default': `${BASE_URL}/es/seguros/${slug}`,
          },
        },
      },
    ]
  );

  // ── Blog ──────────────────────────────────────────────────────────────────────
  const blogIndexEntries: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/es/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          'es-US': `${BASE_URL}/es/blog`,
          'en-US': `${BASE_URL}/en/blog`,
          'x-default': `${BASE_URL}/es/blog`,
        },
      },
    },
    {
      url: `${BASE_URL}/en/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.75,
      alternates: {
        languages: {
          'es-US': `${BASE_URL}/es/blog`,
          'en-US': `${BASE_URL}/en/blog`,
          'x-default': `${BASE_URL}/es/blog`,
        },
      },
    },
  ];

  const esPosts = getAllPosts('es');
  const enPosts = getAllPosts('en');

  const blogPostEntries: MetadataRoute.Sitemap = [
    ...esPosts.map((p) => {
      const enSlug = p.translationSlug ?? p.slug;
      return {
        url: `${BASE_URL}/es/blog/${p.slug}`,
        lastModified: new Date(p.date + 'T12:00:00'),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        alternates: {
          languages: {
            'es-US': `${BASE_URL}/es/blog/${p.slug}`,
            'en-US': `${BASE_URL}/en/blog/${enSlug}`,
            'x-default': `${BASE_URL}/es/blog/${p.slug}`,
          },
        },
      };
    }),
    ...enPosts.map((p) => {
      const esSlug = p.translationSlug ?? p.slug;
      return {
        url: `${BASE_URL}/en/blog/${p.slug}`,
        lastModified: new Date(p.date + 'T12:00:00'),
        changeFrequency: 'monthly' as const,
        priority: 0.65,
        alternates: {
          languages: {
            'es-US': `${BASE_URL}/es/blog/${esSlug}`,
            'en-US': `${BASE_URL}/en/blog/${p.slug}`,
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
