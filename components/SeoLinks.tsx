'use client';

import { usePathname, useSelectedLayoutSegment } from 'next/navigation';
import { getSeoLinks } from '@/lib/seo';

/**
 * Bulunulan sayfanın canonical ve hreflang etiketleri. Sayfaların çoğu client component olduğu
 * için metadata export edemez; kök layout da adresi bilmez. Bu bileşen adresi derleme sırasında
 * okur, React etiketleri statik HTML'in <head>'ine taşır.
 *
 * Kendi `alternates` metadata'sını veren bölümler `lib/seo.ts` içinde hariç tutulmalıdır.
 */
export default function SeoLinks() {
  const pathname = usePathname();
  const isNotFound = useSelectedLayoutSegment() === '_not-found';
  const links = isNotFound ? null : getSeoLinks(pathname);
  if (!links) return null;

  return (
    <>
      <link rel="canonical" href={links.canonical} />
      {Object.entries(links.languages).map(([lang, href]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={href} />
      ))}
    </>
  );
}
