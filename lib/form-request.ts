import { NextRequest, NextResponse } from 'next/server';
import { logMailError, type FormMailAttachment } from '@/lib/mailer';
import { checkRateLimit } from '@/lib/rate-limit';

const MAX_FILE_MB = 5;
const MAX_FILE_BYTES = MAX_FILE_MB * 1024 * 1024;
const MAX_JSON_BYTES = 64 * 1024;
/** Dosya + metin alanları + multipart sınır satırları. */
const MAX_MULTIPART_BYTES = MAX_FILE_BYTES + 256 * 1024;

export const SHORT_TEXT = 200;
export const LONG_TEXT = 10_000;

/** Mesajı ziyaretçiye olduğu gibi gösterilebilecek hata. */
export class FormError extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
  }
}

const FILE_TOO_LARGE = `Dosya boyutu en fazla ${MAX_FILE_MB} MB olabilir.`;

/**
 * Dört form ucunun ortak sarmalayıcısı: gövde okunmadan önce istek sınırını uygular,
 * beklenmeyen hatayı yalnızca sunucu günlüğüne yazar, ziyaretçiye genel mesaj döner.
 */
export function formHandler(
  context: string,
  successMessage: string,
  handle: (request: NextRequest) => Promise<void>
) {
  return async function POST(request: NextRequest) {
    const retryAfter = checkRateLimit(request.headers);
    if (retryAfter !== null) {
      return NextResponse.json(
        { error: 'Çok fazla gönderim yapıldı. Lütfen bir süre sonra tekrar deneyin.' },
        { status: 429, headers: { 'Retry-After': String(retryAfter) } }
      );
    }

    try {
      await handle(request);
      return NextResponse.json({ message: successMessage }, { status: 200 });
    } catch (error) {
      if (error instanceof FormError) {
        return NextResponse.json({ error: error.message }, { status: error.status });
      }
      logMailError(context, error);
      return NextResponse.json(
        {
          error:
            'Mesajınız şu anda gönderilemedi. Lütfen daha sonra tekrar deneyin veya bizimle doğrudan iletişime geçin.',
        },
        { status: 500 }
      );
    }
  };
}

/** Content-Length eksik ya da yanlış olsa da en fazla `maxBytes` belleğe alır. */
async function readBody(request: NextRequest, maxBytes: number, tooLarge: string) {
  if (Number(request.headers.get('content-length')) > maxBytes) {
    throw new FormError(tooLarge, 413);
  }

  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = request.body?.getReader();
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) throw new FormError(tooLarge, 413);
    chunks.push(value);
  }
  return Buffer.concat(chunks);
}

export async function readJsonFields(request: NextRequest): Promise<Record<string, unknown>> {
  const body = await readBody(request, MAX_JSON_BYTES, 'Gönderilen metin çok uzun.');
  let data: unknown;
  try {
    data = JSON.parse(body.toString('utf8'));
  } catch {
    data = null;
  }
  if (typeof data !== 'object' || data === null) throw new FormError('Geçersiz istek.');
  return data as Record<string, unknown>;
}

export async function readFormData(request: NextRequest): Promise<FormData> {
  const body = await readBody(request, MAX_MULTIPART_BYTES, FILE_TOO_LARGE);
  try {
    return await new Response(body, {
      headers: { 'Content-Type': request.headers.get('content-type') ?? '' },
    }).formData();
  } catch {
    throw new FormError('Geçersiz istek.');
  }
}

/** Metin olmayan değer boş sayılır; fazla uzun değer sessizce kesilmez, reddedilir. */
function readText(value: unknown, maxLength: number): string {
  const text = typeof value === 'string' ? value.trim() : '';
  if (text.length > maxLength) {
    throw new FormError(`Bir alan çok uzun. En fazla ${maxLength} karakter girebilirsiniz.`);
  }
  return text;
}

/** Tek satırlık alan: konu satırına da girdiği için satır sonu ve denetim karakterleri silinir. */
export function readLine(value: unknown): string {
  return readText(value, SHORT_TEXT).replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ');
}

export function readParagraph(value: unknown): string {
  return readText(value, LONG_TEXT);
}

export function requireFields(...values: unknown[]) {
  if (values.some((value) => !value)) throw new FormError('Tüm zorunlu alanları doldurunuz.');
}

/** Tek adres kabul eder; virgül, boşluk ve <> ile Reply-To'ya ek alıcı sokulamaz. */
export function requireEmail(email: string) {
  if (!/^[^\s@,;:<>()[\]\\"]+@[^\s@,;:<>()[\]\\"]+\.[^\s@,;:<>()[\]\\"]+$/.test(email)) {
    throw new FormError('Geçerli bir e-posta adresi giriniz.');
  }
}

const PDF = [0x25, 0x50, 0x44, 0x46];
const OLE = [0xd0, 0xcf, 0x11, 0xe0];
const ZIP = [0x50, 0x4b, 0x03, 0x04];
const JPEG = [0xff, 0xd8, 0xff];
const PNG = [0x89, 0x50, 0x4e, 0x47];

/** Uzantı -> dosyanın ilk baytları. Tarayıcının bildirdiği MIME türüne güvenilmez. */
const FILE_SIGNATURES: Record<string, number[]> = {
  pdf: PDF,
  doc: OLE,
  xls: OLE,
  docx: ZIP,
  xlsx: ZIP,
  jpg: JPEG,
  jpeg: JPEG,
  png: PNG,
};

export const RESUME_TYPES = ['pdf', 'doc', 'docx'];
export const QUOTE_TYPES = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'jpg', 'jpeg', 'png'];

/** Dosya seçilmediyse null döner. */
export async function readAttachment(
  value: FormDataEntryValue | null,
  allowedTypes: string[]
): Promise<FormMailAttachment | null> {
  if (!(value instanceof File) || value.size === 0) return null;
  if (value.size > MAX_FILE_BYTES) throw new FormError(FILE_TOO_LARGE, 413);

  const filename = value.name.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069/\\]+/g, '_');
  const extension = filename.split('.').pop()!.toLowerCase();
  const content = Buffer.from(await value.arrayBuffer());
  const matches =
    allowedTypes.includes(extension) &&
    // PDF okuyucular başlığın önünde birkaç bayta izin verir; bazı üreticiler bunu yapar.
    (extension === 'pdf'
      ? content.subarray(0, 1024).includes(Buffer.from(PDF))
      : content.subarray(0, 8).indexOf(Buffer.from(FILE_SIGNATURES[extension])) === 0);
  if (!matches) {
    throw new FormError(
      `Dosya türü desteklenmiyor. Kabul edilen türler: ${allowedTypes.join(', ').toUpperCase()}.`,
      415
    );
  }

  return { filename: filename.slice(-150), content };
}

export function describeAttachment({ filename, content }: FormMailAttachment) {
  return `${filename} (${(content.byteLength / 1024).toFixed(2)} KB)`;
}
