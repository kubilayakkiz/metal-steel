'use client';

import { usePathname, useSelectedLayoutSegment } from 'next/navigation';
import { splitLocale } from '@/lib/seo';

/**
 * Adresin dilini ve yazı yönünü taşıyan <html> etiketi. Kök layout adresi bilmez; bu bileşen adresi derleme
 * sırasında okur, böylece sayfalar statik kalır. 404 sayfasının metni her adreste Türkçedir.
 */
export default function HtmlDocument({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const isNotFound = useSelectedLayoutSegment() === '_not-found';

  const locale = isNotFound ? 'tr' : splitLocale(pathname).locale;

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      {children}
    </html>
  );
}
