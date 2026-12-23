import { SITE_URL } from '@/lib/contact-departments';
import { locales, type Locale } from '@/lib/i18n/translations';

/**
 * Canonical ve hreflang kuralları. `components/SeoLinks.tsx` (sayfa <head>'i) ve
 * `app/sitemap.ts` aynı kuralları buradan okur.
 *
 * Her sayfa varsayılan olarak beş dilde kendi metnini gösterir ve kanonik adresi kendisidir.
 * Aşağıdaki sayfalar bazı dillerde başka bir dilin metnini gösterir; o dillerin kanonik adresi
 * metni gösterilen sayfadır. Bir sayfa çevrildiğinde ilgili listeden çıkarılmalıdır.
 */

/** AR / RU / FR adreslerinde İngilizce metin gösteren sayfalar. */
const ENGLISH_FALLBACK_PATHS = new Set([
  // LegalPage
  '/bilgi-toplumu-hizmetleri',
  '/cerez-politikasi',
  '/kvkk',
  // FlatSteelProductPage
  '/urunler/alusi-sac',
  '/urunler/aluzinc-sac',
  '/urunler/corten-sac',
  '/urunler/elektro-galvanizli-sac',
  '/urunler/galfan-sac',
  '/urunler/galvanil-sac',
  '/urunler/sicak-haddelenmis-asitlenmis-sac',
]);

/** AR / RU / FR adreslerinde Türkçe metin gösteren sayfalar (ProductCategoryPage). */
const TURKISH_FALLBACK_PATHS = new Set([
  '/urunler/boru-ve-kutu-profiller',
  '/urunler/hadde-profil',
  '/urunler/yassi-celikler',
]);

/** Kanonik etiketi burada üretilmeyen bölümler: blog kendi metadata'sını (`lib/blogMetadata.ts`) kullanır. */
const EXCLUDED_SECTIONS = ['/admin', '/blog'];

/** "/en/kvkk" -> { locale: 'en', path: '/kvkk' } */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split('/');
  const locale = locales.find((l) => l !== 'tr' && l === first);
  return locale ? { locale, path: `/${rest.join('/')}` } : { locale: 'tr', path: pathname };
}

/** Ana sayfalar sonda eğik çizgi olmadan döner ("/en/" yönlendirilir, "/en" 200 verir). */
export function getPageUrl(path: string, locale: Locale): string {
  const prefix = locale === 'tr' ? '' : `/${locale}`;
  return `${SITE_URL}${prefix}${path === '/' ? '' : path}`;
}

/** Sayfanın verilen dildeki adresinde gerçekte gösterilen metnin dili. */
function getTextLocale(path: string, locale: Locale): Locale {
  if (locale === 'tr' || locale === 'en') return locale;
  if (ENGLISH_FALLBACK_PATHS.has(path)) return 'en';
  if (TURKISH_FALLBACK_PATHS.has(path)) return 'tr';
  return locale;
}

/** Dilsiz yolun kendi metnini gösterdiği diller; hreflang ve sitemap yalnızca bunları listeler. */
export function getOwnTextLocales(path: string): Locale[] {
  return locales.filter((locale) => getTextLocale(path, locale) === locale);
}

export function getLanguageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(getOwnTextLocales(path).map((l) => [l, getPageUrl(path, l)])),
    'x-default': getPageUrl(path, 'tr'),
  };
}

export function getSeoLinks(pathname: string) {
  const { locale, path } = splitLocale(pathname);
  if (EXCLUDED_SECTIONS.some((s) => path === s || path.startsWith(`${s}/`))) return null;

  return {
    canonical: getPageUrl(path, getTextLocale(path, locale)),
    languages: getLanguageAlternates(path),
  };
}
