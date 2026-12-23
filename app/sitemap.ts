import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { MetadataRoute } from 'next';
import { getBlogPosts } from '@/lib/blog';
import { getLanguageAlternates, getOwnTextLocales, getPageUrl } from '@/lib/seo';

// Sayfa listesi derleme sırasında klasörlerden okunur; çalışma anında kaynak dosya aranmaz.
export const dynamic = 'force-static';

/** Türkçe sayfalar her dilde aynı yolla bulunur; dil klasörleri bu yüzden taranmaz. */
const SKIPPED_FOLDERS = new Set(['admin', 'api', 'ar', 'en', 'fr', 'ru']);

/** `next.config.ts` içinde yönlendirilen yollar (dil öneki olmadan). */
const REDIRECTED_PATHS = new Set([
  '/urunler/zam',
  '/urunler/zam-detay',
  '/urunler/asitlenmis-sac',
  '/urunler/silisli-sac',
  '/urunler/gunes-enerji-santralleri',
]);

function findPagePaths(path = ''): string[] {
  const entries = readdirSync(join(process.cwd(), 'app', path), { withFileTypes: true });

  return entries.flatMap((entry) => {
    if (entry.isFile()) return entry.name === 'page.tsx' ? [path || '/'] : [];
    const isSkipped = entry.name.startsWith('[') || (!path && SKIPPED_FOLDERS.has(entry.name));
    return isSkipped ? [] : findPagePaths(`${path}/${entry.name}`);
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = findPagePaths()
    .filter((path) => !REDIRECTED_PATHS.has(path))
    .sort()
    .flatMap((path) =>
      getOwnTextLocales(path).map((locale) => ({
        url: getPageUrl(path, locale),
        changeFrequency: 'weekly' as const,
        priority: path === '/' ? 1 : 0.8,
        alternates: { languages: getLanguageAlternates(path) },
      }))
    );

  // Yazılar yalnızca Türkçe ve İngilizcedir; bkz. `lib/blogMetadata.ts`.
  const posts = getBlogPosts().flatMap(({ slug, date }) => {
    const path = `/blog/${slug}`;
    const tr = getPageUrl(path, 'tr');
    const en = getPageUrl(path, 'en');
    return [tr, en].map((url) => ({
      url,
      lastModified: date,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: { tr, en, 'x-default': tr } },
    }));
  });

  return [...pages, ...posts];
}
