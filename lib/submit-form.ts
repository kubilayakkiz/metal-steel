import { getTranslations, type Locale } from '@/lib/i18n/translations';

/**
 * Formu gönderir. Yalnızca 2xx yanıtta null, diğer her durumda (ağ kopması dahil)
 * ziyaretçiye gösterilecek mesajı döner; hata fırlatmaz.
 *
 * API hata metinleri Türkçedir: Türkçe sayfada olduğu gibi gösterilir, diğer dillerde
 * mesaj durum kodundan seçilir. `generalError`, sayfanın kendi dilindeki genel hatasıdır.
 */
export async function submitForm(
  url: string,
  body: FormData | Record<string, string>,
  locale: Locale,
  generalError: string
): Promise<string | null> {
  const isMultipart = body instanceof FormData;

  let response: Response;
  try {
    response = await fetch(
      url,
      isMultipart
        ? { method: 'POST', body }
        : {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          }
    );
  } catch (error) {
    console.error('Form submit error:', error);
    return generalError;
  }

  if (response.ok) return null;

  if (locale === 'tr') {
    // Yanıtı API değil de sunucunun önündeki vekil ürettiyse gövde JSON olmayabilir.
    const data = await response.json().catch(() => null);
    if (typeof data?.error === 'string') return data.error;
  }

  const { formErrors } = getTranslations(locale).common;
  switch (response.status) {
    case 400:
      return formErrors.invalid;
    case 413:
      return isMultipart ? formErrors.fileTooLarge : formErrors.invalid;
    case 415:
      return formErrors.fileType;
    case 429:
      return formErrors.tooManyRequests;
    default:
      return generalError;
  }
}
