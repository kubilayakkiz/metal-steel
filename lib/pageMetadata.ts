import type { Metadata } from 'next';
import { COMPANY_BRAND, COMPANY_NAME } from '@/lib/contact-departments';

/**
 * Sayfanın <title> ve açıklamasını kendi metinlerinden üretir: başlık + marka, alt başlık +
 * `detail` metninin ilk cümlesi. Metinler sayfanın gösterdiği dilden verilmelidir.
 */
export function getPageMetadata(
  { title, subtitle }: { title: string; subtitle: string },
  detail?: string
): Metadata {
  return {
    title: `${title} - ${COMPANY_BRAND}`,
    description: [subtitle, detail && getFirstSentence(detail)]
      .filter((text): text is string => Boolean(text))
      .map((text) => (/[.!?؟]$/.test(text) ? text : `${text}.`))
      .join(' '),
  };
}

function getFirstSentence(text: string): string {
  // Ticari unvandaki noktalar cümle sonu sayılmasın diye önce marka adına çevrilir.
  return text.replaceAll(COMPANY_NAME, COMPANY_BRAND).split(/(?<=[.!?؟])\s+/)[0];
}
