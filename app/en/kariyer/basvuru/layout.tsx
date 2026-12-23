import { getTranslations } from '@/lib/i18n/translations';
import { getPageMetadata } from '@/lib/pageMetadata';

const t = getTranslations('en');

// page.tsx client component olduğu için metadata export edemez.
export const metadata = getPageMetadata(t.career.basvuru, t.career.basvuru.formDesc);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
