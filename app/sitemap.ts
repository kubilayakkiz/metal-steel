import type { MetadataRoute } from 'next';
import { getBlogPosts } from '@/lib/blog';
import { SITE_URL } from '@/lib/contact-departments';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/urunler/yassi-celikler',
    '/iletisim',
    '/teklif-al',
    '/kurumsal/hakkimizda',
    '/blog',
    '/en/blog',
  ];

  const pages = paths.map((path, index) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    changeFrequency: 'weekly' as const,
    priority: index === 0 ? 1 : 0.8,
  }));

  const posts = getBlogPosts().flatMap(({ slug, date }) =>
    [`/blog/${slug}`, `/en/blog/${slug}`].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: date,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))
  );

  return [...pages, ...posts];
}
