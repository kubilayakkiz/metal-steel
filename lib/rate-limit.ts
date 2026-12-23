import { isIP } from 'net';

/**
 * Tek Node süreci için bellek içi, sabit pencereli istek sınırı.
 * Sayaçlar süreç yeniden başlayınca sıfırlanır; birden fazla süreç çalıştırılırsa
 * her süreç kendi sayacını tutar.
 */
const IP_LIMIT = 10;
const IP_WINDOW_MS = 10 * 60 * 1000;
/** Çok sayıda IP'den gelen toplu gönderimde posta kutusunu koruyan üst sınır. */
const TOTAL_LIMIT = 200;
const TOTAL_WINDOW_MS = 60 * 60 * 1000;
const MAX_TRACKED_IPS = 10_000;

type Counter = { count: number; resetAt: number };
type Store = { ips: Map<string, Counter>; total: Counter };

// Next her route'u ayrı paketleyebildiği için sayaçlar modülde değil globalThis'te durur;
// böylece sınır dört form için ortaktır.
const globalStore = globalThis as typeof globalThis & { __formRateLimit?: Store };

function getStore(): Store {
  globalStore.__formRateLimit ??= { ips: new Map(), total: { count: 0, resetAt: 0 } };
  return globalStore.__formRateLimit;
}

/** IPv6'da tek abone genelde bir /64 bloğunun tamamına sahiptir; sayaç blok başına tutulur. */
function ipv6Prefix(ip: string): string {
  const [head, tail] = ip.toLowerCase().split('%')[0].split('::');
  const headGroups = head ? head.split(':') : [];
  const tailGroups = tail ? tail.split(':') : [];
  const missing = tail === undefined ? 0 : 8 - headGroups.length - tailGroups.length;
  const groups = [...headGroups, ...Array(Math.max(missing, 0)).fill('0'), ...tailGroups];
  return `${groups.slice(0, 4).map((group) => group.replace(/^0+(?=.)/, '')).join(':')}::/64`;
}

/**
 * Hostinger CDN gerçek ziyaretçi IP'sini X-Forwarded-For'un SON girdisi olarak ekler.
 * Önceki girdileri ziyaretçi kendisi yazabileceği için onlara bakılmaz. Başlık hiç yoksa
 * Next, soketin adresini yazar. Sitenin önüne ikinci bir proxy (ör. Cloudflare) konursa
 * son girdi o proxy'nin adresi olur ve burası güncellenmelidir.
 * https://www.hostinger.com/support/hostinger-cdn-visitor-ip-addresses-in-logs-and-analytics/
 */
export function getClientKey(headers: Headers): string {
  const last = (headers.get('x-forwarded-for') ?? '').split(',').pop()!.trim();
  const ip = last.replace(/^::ffff:(?=\d+\.)/i, '');
  const version = isIP(ip);
  if (version === 4) return ip;
  if (version === 6) return ipv6Prefix(ip);
  return 'unknown';
}

function hit(counter: Counter, windowMs: number, now: number) {
  if (counter.resetAt <= now) {
    counter.count = 0;
    counter.resetAt = now + windowMs;
  }
  counter.count += 1;
}

/** İsteği sayar; sınır aşıldıysa kaç saniye beklenmesi gerektiğini, aşılmadıysa null döner. */
export function checkRateLimit(headers: Headers, now = Date.now()): number | null {
  const { ips, total } = getStore();
  const key = getClientKey(headers);

  let counter = ips.get(key);
  if (!counter) {
    if (ips.size >= MAX_TRACKED_IPS) {
      for (const [ip, entry] of ips) {
        if (entry.resetAt <= now) ips.delete(ip);
      }
      // Hâlâ doluysa en eski kayıt çıkarılır; bellek sınırsız büyümez.
      if (ips.size >= MAX_TRACKED_IPS) ips.delete(ips.keys().next().value!);
    }
    counter = { count: 0, resetAt: 0 };
    ips.set(key, counter);
  }

  hit(counter, IP_WINDOW_MS, now);
  if (counter.count > IP_LIMIT) return Math.ceil((counter.resetAt - now) / 1000);

  hit(total, TOTAL_WINDOW_MS, now);
  if (total.count > TOTAL_LIMIT) return Math.ceil((total.resetAt - now) / 1000);

  return null;
}
