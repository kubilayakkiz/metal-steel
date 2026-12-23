import type { Metadata } from 'next';
import { getBlogLanguage, getBlogPost, getBlogPosts, blogUi } from '@/lib/blog';
import { COMPANY_BRAND } from '@/lib/contact-departments';
import { getPathWithLocale, locales, type Locale } from '@/lib/i18n/translations';

export function blogStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

export function getBlogListMetadata(locale: Locale): Metadata {
  const ui = blogUi[locale];
  const title = `${ui.title} | ${COMPANY_BRAND}`;
  const url = getPathWithLocale('/blog', locale);

  return {
    title,
    description: ui.subtitle,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, getPathWithLocale('/blog', l)])),
        'x-default': '/blog',
      },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: COMPANY_BRAND,
      title,
      description: ui.subtitle,
      images: [getBlogPosts()[0].image],
    },
    twitter: { card: 'summary_large_image', title, description: ui.subtitle },
  };
}

export function getBlogPostMetadata(slug: string, locale: Locale): Metadata {
  const post = getBlogPost(slug);
  if (!post) return {};

  // AR / RU / FR sayfaları İngilizce metni gösterdiği için kanonik adres İngilizce sayfadır.
  const language = getBlogLanguage(locale);
  const copy = post[language];
  const path = `/blog/${slug}`;
  const url = getPathWithLocale(path, language);
  const title = `${copy.title} | ${COMPANY_BRAND}`;

  return {
    title,
    description: copy.excerpt,
    alternates: {
      canonical: url,
      languages: { tr: path, en: getPathWithLocale(path, 'en'), 'x-default': path },
    },
    openGraph: {
      type: 'article',
      url,
      siteName: COMPANY_BRAND,
      title: copy.title,
      description: copy.excerpt,
      publishedTime: post.date,
      images: [{ url: post.image, width: 1600, height: 1000, alt: copy.imageAlt }],
    },
    twitter: { card: 'summary_large_image', title: copy.title, description: copy.excerpt },
  };
}
