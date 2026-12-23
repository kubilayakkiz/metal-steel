import type { Locale } from '@/lib/i18n/translations';

/**
 * Ürün kategorileri ve alt ürünler
 */

interface LocalizedName {
  nameTr: string;
  nameEn: string;
  nameAr: string;
  nameRu: string;
  nameFr: string;
}

export interface ProductItem extends LocalizedName {
  slug: string;
  image?: string;
}

export interface ProductCategory extends LocalizedName {
  slug: string;
  description: Record<Locale, string>;
  products: ProductItem[];
}

export const productCategories: ProductCategory[] = [
  {
    slug: 'yassi-celikler',
    nameTr: 'Yassı Çelikler',
    nameEn: 'Flat Steels',
    nameAr: 'الصلب المسطح',
    nameRu: 'Плоская сталь',
    nameFr: 'Aciers plats',
    description: {
      tr: 'Corten, sıcak ve soğuk hadde, asitlenmiş, galvaniz, elektro galvaniz, boyalı, Alusi, Aluzinc, Galvanil, Galfan ve Magnelis yassı çelik ürünleri.',
      en: 'Corten, hot and cold rolled, pickled, galvanized, electro-galvanized, pre-painted, Alusi, Aluzinc, galvannealed, Galfan and Magnelis flat steel products.',
      ar: 'منتجات الصلب المسطح: كورتن، والمدلفن على الساخن وعلى البارد، والمنقوع، والمجلفن، والمجلفن كهربائياً، والمطلي، وAlusi وAluzinc وGalvannealed وGalfan وMagnelis.',
      ru: 'Плоский прокат: Corten, горячекатаная и холоднокатаная, травленая, оцинкованная, электролитически оцинкованная и окрашенная сталь, а также Alusi, Aluzinc, Galvannealed, Galfan и Magnelis.',
      fr: 'Produits plats en acier : Corten, laminés à chaud et à froid, décapés, galvanisés, électrozingués, peints, Alusi, Aluzinc, Galvannealed, Galfan et Magnelis.',
    },
    products: [
      {
        slug: 'corten-sac',
        nameTr: 'Corten Sac',
        nameEn: 'Corten Steel',
        nameAr: 'صفيح فولاذي كورتن (Corten)',
        nameRu: 'Лист из атмосферостойкой стали (Corten)',
        nameFr: 'Tôle en acier Corten',
        image: '/products/corten-sac.png',
      },
      {
        slug: 'sicak-haddelenmis-sac',
        nameTr: 'Sıcak Haddelenmiş Sac',
        nameEn: 'Hot Rolled Steel',
        nameAr: 'صفيح مدلفن ساخن',
        nameRu: 'Горячекатаный лист',
        nameFr: 'Tôle laminée à chaud',
        image: '/products/sicak-haddelenmis-sac.jpg',
      },
      {
        slug: 'sicak-haddelenmis-asitlenmis-sac',
        nameTr: 'Sıcak Haddelenmiş Asitlenmiş Sac',
        nameEn: 'Pickled Hot Rolled',
        nameAr: 'صفيح مدلفن ساخن منقوع',
        nameRu: 'Горячекатаный травленый лист',
        nameFr: 'Tôle laminée à chaud décapée',
        image: '/products/asitlenmis-sac.png',
      },
      {
        slug: 'soguk-haddelenmis-sac',
        nameTr: 'Soğuk Haddelenmiş Sac',
        nameEn: 'Cold Rolled Steel',
        nameAr: 'صفيح مدلفن بارد',
        nameRu: 'Холоднокатаный лист',
        nameFr: 'Tôle laminée à froid',
        image: '/products/soguk-haddelenmis-sac.jpg',
      },
      {
        slug: 'galvanizli-sac',
        nameTr: 'Galvaniz Kaplı Sac',
        nameEn: 'Galvanized Steel',
        nameAr: 'صفيح مجلفن',
        nameRu: 'Оцинкованный лист',
        nameFr: 'Tôle galvanisée',
        image: '/products/galvanizli-sac.jpg',
      },
      {
        slug: 'elektro-galvanizli-sac',
        nameTr: 'Elektro Galvaniz Kaplı Sac',
        nameEn: 'Electro-galvanized Steel',
        nameAr: 'صفيح مجلفن كهربائياً',
        nameRu: 'Электролитически оцинкованный лист',
        nameFr: 'Tôle électrozinguée',
        image: '/products/elektro-galvanizli-sac.jpg',
      },
      {
        slug: 'boyali-sac',
        nameTr: 'Boyalı Sac',
        nameEn: 'Pre-painted Steel',
        nameAr: 'صفيح مطلي',
        nameRu: 'Окрашенный лист',
        nameFr: 'Tôle peinte',
        image: '/products/boyali-sac.jpg',
      },
      {
        slug: 'alusi-sac',
        nameTr: 'Alüminyum-Silikon Alaşımlı (Alusi) Sac',
        nameEn: 'Alusi Steel',
        nameAr: 'صفيح مطلي بسبيكة الألومنيوم والسيليكون (Alusi)',
        nameRu: 'Лист с алюмокремниевым покрытием (Alusi)',
        nameFr: 'Tôle à revêtement aluminium-silicium (Alusi)',
        image: '/products/alusi-sac.jpg',
      },
      {
        slug: 'aluzinc-sac',
        nameTr: 'Alüminyum-Çinko-Silikon Alaşımlı (Aluzinc) Sac',
        nameEn: 'Aluzinc Steel',
        nameAr: 'صفيح مطلي بسبيكة الألومنيوم والزنك والسيليكون (Aluzinc)',
        nameRu: 'Лист с алюмоцинковым покрытием (Aluzinc)',
        nameFr: 'Tôle à revêtement aluminium-zinc-silicium (Aluzinc)',
        image: '/products/aluzinc-sac.jpg',
      },
      {
        slug: 'galvanil-sac',
        nameTr: 'Galvanil (Galvannealed) Sac',
        nameEn: 'Galvannealed Steel',
        nameAr: 'صفيح مطلي بسبيكة الزنك والحديد (Galvannealed)',
        nameRu: 'Лист с железоцинковым покрытием (Galvannealed)',
        nameFr: 'Tôle à revêtement zinc-fer (Galvannealed)',
        image: '/products/galvanil-sac.png',
      },
      {
        slug: 'galfan-sac',
        nameTr: 'Galfan Sac',
        nameEn: 'Galfan Steel',
        nameAr: 'صفيح مطلي بـ Galfan',
        nameRu: 'Лист с покрытием Galfan',
        nameFr: 'Tôle à revêtement Galfan',
        image: '/products/galfan-sac.jpg',
      },
      {
        slug: 'magnelis-zam-kaplamali-celik-sac',
        nameTr: 'Zinc-Magnezyum (Magnelis) Sac',
        nameEn: 'Zinc-Magnesium (Magnelis)',
        nameAr: 'صفيح فولاذي مطلي بـ Magnelis (ZAM)',
        nameRu: 'Стальной лист с покрытием Magnelis (ZAM)',
        nameFr: 'Tôle d\'acier revêtue Magnelis (ZAM)',
        image: '/products/magnelis-sac.jpg',
      },
    ],
  },
  {
    slug: 'boru-ve-kutu-profiller',
    nameTr: 'Boru ve Kutu Profiller',
    nameEn: 'Pipe and Box Profiles',
    nameAr: 'الأنابيب والملفات',
    nameRu: 'Трубы и профили',
    nameFr: 'Tubes et profilés',
    description: {
      tr: 'Çelik boru ve kutu profil ürünleri.',
      en: 'Steel pipe and box profile products.',
      ar: 'منتجات الأنابيب والملفات الفولاذية.',
      ru: 'Стальные трубы и профили.',
      fr: 'Tubes et profilés en acier.',
    },
    products: [
      {
        slug: 'boru-profilleri',
        nameTr: 'Boru Profilleri',
        nameEn: 'Pipe Profiles',
        nameAr: 'ملفات الأنابيب',
        nameRu: 'Трубные профили',
        nameFr: 'Profils de tuyaux',
        image: '/boru_profil.jpg',
      },
      {
        slug: 'kare-dikdortgen-kutu-profil',
        nameTr: 'Kare ve Dikdörtgen Kutu Profil',
        nameEn: 'Square and Rectangular Box Profile',
        nameAr: 'ملف مربع ومستطيل',
        nameRu: 'Квадратный и прямоугольный профиль',
        nameFr: 'Profil carré et rectangulaire',
        image: '/boru_profil.jpg',
      },
      {
        slug: 'c-profil',
        nameTr: 'C Profil',
        nameEn: 'C Profile',
        nameAr: 'ملف C',
        nameRu: 'C-профиль',
        nameFr: 'Profil C',
        image: '/boru_profil.jpg',
      },
    ],
  },
  {
    slug: 'hadde-profil',
    nameTr: 'Hadde Profil Grubu',
    nameEn: 'Rolled Profile Group',
    nameAr: 'مجموعة الملفات المدلفنة',
    nameRu: 'Сортовой прокат',
    nameFr: 'Profilés laminés',
    description: {
      tr: 'Hadde profil ürünleri.',
      en: 'Rolled profile products.',
      ar: 'منتجات الملفات المدلفنة.',
      ru: 'Продукция сортового проката.',
      fr: 'Produits en profilés laminés.',
    },
    products: [
      {
        slug: 'hea-profiller',
        nameTr: 'HEA Profiller',
        nameEn: 'HEA Profiles',
        nameAr: 'ملفات HEA',
        nameRu: 'Профили HEA',
        nameFr: 'Profils HEA',
        image: '/insaatdemiri.jpg',
      },
      {
        slug: 'heb-profiller',
        nameTr: 'HEB Profiller',
        nameEn: 'HEB Profiles',
        nameAr: 'ملفات HEB',
        nameRu: 'Профили HEB',
        nameFr: 'Profils HEB',
        image: '/insaatdemiri.jpg',
      },
      {
        slug: 'ipe-profiller',
        nameTr: 'IPE Profiller',
        nameEn: 'IPE Profiles',
        nameAr: 'ملفات IPE',
        nameRu: 'Профили IPE',
        nameFr: 'Profils IPE',
        image: '/insaatdemiri.jpg',
      },
      {
        slug: 'npi-profiller',
        nameTr: 'NPI Profiller',
        nameEn: 'NPI Profiles',
        nameAr: 'ملفات NPI',
        nameRu: 'Профили NPI',
        nameFr: 'Profils NPI',
        image: '/insaatdemiri.jpg',
      },
      {
        slug: 'npu-profiller',
        nameTr: 'NPU Profiller',
        nameEn: 'NPU Profiles',
        nameAr: 'ملفات NPU',
        nameRu: 'Профили NPU',
        nameFr: 'Profils NPU',
        image: '/insaatdemiri.jpg',
      },
      {
        slug: 'kosebent-demiri',
        nameTr: 'Köşebent Demiri',
        nameEn: 'Angle Iron',
        nameAr: 'حديد الزاوية',
        nameRu: 'Угловая сталь',
        nameFr: 'Cornières',
        image: '/insaatdemiri.jpg',
      },
      {
        slug: 'insaat-demiri',
        nameTr: 'İnşaat Demiri',
        nameEn: 'Rebar',
        nameAr: 'حديد التسليح',
        nameRu: 'Арматура',
        nameFr: 'Armature',
        image: '/insaatdemiri.jpg',
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return productCategories.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): ProductItem | undefined {
  for (const category of productCategories) {
    const product = category.products.find((p) => p.slug === slug);
    if (product) return product;
  }
  return undefined;
}

export function getYassiProducts(): ProductItem[] {
  return getCategoryBySlug('yassi-celikler')?.products ?? [];
}

const nameKeys = {
  tr: 'nameTr',
  en: 'nameEn',
  ar: 'nameAr',
  ru: 'nameRu',
  fr: 'nameFr',
} as const satisfies Record<Locale, keyof LocalizedName>;

/** Ürünün veya kategorinin verilen dildeki adı. */
export function getProductDisplayName(item: LocalizedName, locale: Locale): string {
  return item[nameKeys[locale]];
}
