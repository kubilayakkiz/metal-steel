import type { Locale } from '@/lib/i18n/translations';

/**
 * Blog yazıları.
 *
 * Yeni yazı eklemek için `blogPosts` dizisine bir kayıt ekleyin ve kapak görselini
 * `public/blog/` altına koyun (1600x1000 px JPG önerilir). Liste, detay sayfası ve
 * sitemap otomatik güncellenir. AR / RU / FR sayfaları, ürün sayfalarında olduğu gibi
 * İngilizce metni gösterir.
 */

export type BlogLanguage = 'tr' | 'en';

export type BlogTable = {
  head: string[];
  rows: string[][];
};

export type BlogSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  table?: BlogTable;
  note?: string;
};

export type BlogPostCopy = {
  title: string;
  excerpt: string;
  category: string;
  imageAlt: string;
  sections: BlogSection[];
};

export type BlogPost = {
  slug: string;
  /** YYYY-MM-DD */
  date: string;
  image: string;
  relatedProducts: { slug: string; nameTr: string; nameEn: string }[];
  tr: BlogPostCopy;
  en: BlogPostCopy;
};

export const blogUi: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    allPosts: string;
    otherPosts: string;
    relatedProducts: string;
    ctaText: string;
  }
> = {
  tr: {
    title: 'Blog',
    subtitle: 'Çelik seçimi, kaplamalar ve malzeme standartları üzerine pratik bilgiler.',
    allPosts: 'Tüm yazılar',
    otherPosts: 'Diğer yazılar',
    relatedProducts: 'İlgili ürünler',
    ctaText: 'Projeniz için doğru kalite, kalınlık ve kaplamayı birlikte belirleyelim.',
  },
  en: {
    title: 'Blog',
    subtitle: 'Practical notes on choosing steel, coatings and material standards.',
    allPosts: 'All posts',
    otherPosts: 'Other posts',
    relatedProducts: 'Related products',
    ctaText: 'Let us help you settle on the right grade, thickness and coating for your project.',
  },
  ar: {
    title: 'المدونة',
    subtitle: 'معلومات عملية حول اختيار الفولاذ والطلاءات ومعايير المواد.',
    allPosts: 'جميع المقالات',
    otherPosts: 'مقالات أخرى',
    relatedProducts: 'منتجات ذات صلة',
    ctaText: 'دعنا نحدد معًا الدرجة والسماكة والطلاء المناسب لمشروعك.',
  },
  ru: {
    title: 'Блог',
    subtitle: 'Практические материалы о выборе стали, покрытиях и стандартах.',
    allPosts: 'Все статьи',
    otherPosts: 'Другие статьи',
    relatedProducts: 'Связанная продукция',
    ctaText: 'Поможем подобрать марку, толщину и покрытие для вашего проекта.',
  },
  fr: {
    title: 'Blog',
    subtitle: 'Conseils pratiques sur le choix des aciers, les revêtements et les normes.',
    allPosts: 'Tous les articles',
    otherPosts: 'Autres articles',
    relatedProducts: 'Produits associés',
    ctaText: 'Définissons ensemble la nuance, l’épaisseur et le revêtement adaptés à votre projet.',
  },
};

const blogPosts: BlogPost[] = [
  {
    slug: 'galvanizli-sac-kaplama-kalinligi-secimi',
    date: '2026-12-23',
    image: '/blog/galvanizli-sac-kaplama.jpg',
    relatedProducts: [
      { slug: 'galvanizli-sac', nameTr: 'Galvanizli Sac', nameEn: 'Galvanized Steel' },
      { slug: 'galfan-sac', nameTr: 'Galfan Sac', nameEn: 'Galfan Steel' },
      { slug: 'elektro-galvanizli-sac', nameTr: 'Elektro Galvanizli Sac', nameEn: 'Electro-galvanized Steel' },
    ],
    tr: {
      title: 'Galvanizli Sacta Z100, Z275 ve Z600 Ne Anlama Gelir?',
      excerpt:
        'Galvanizli sac siparişindeki Z değeri, çinko kaplamanın kütlesini gösterir. Hangi ortamda hangi kaplamanın seçileceğini örneklerle anlatıyoruz.',
      category: 'Malzeme Rehberi',
      imageAlt: 'Galvanizli çelik sac ruloları',
      sections: [
        {
          paragraphs: [
            'Galvanizli sac siparişinde kalite ve kalınlık kadar önemli bir değer daha vardır: kaplama kütlesi. DX51D+Z275 gibi bir gösterimde “Z”, sıcak daldırma çinko kaplamayı; “275” ise sacın iki yüzündeki toplam çinko kütlesini gram/metrekare olarak ifade eder.',
          ],
        },
        {
          heading: 'Z değeri mikrona nasıl çevrilir?',
          paragraphs: [
            'Z değeri iki yüzün toplamı olduğu için önce ikiye bölünür, ardından çinkonun yoğunluğuna (yaklaşık 7,1 g/cm³) bölünür. Z275 için yüzey başına yaklaşık 20 mikron elde edilir. Bu, sık yapılan bir hatayı da açıklar: 275 değeri tek yüze ait değildir.',
          ],
          table: {
            head: ['Kaplama', 'Toplam kütle (iki yüz)', 'Yüzey başına yaklaşık kalınlık'],
            rows: [
              ['Z100', '100 g/m²', '7 µm'],
              ['Z275', '275 g/m²', '20 µm'],
              ['Z350', '350 g/m²', '25 µm'],
              ['Z450', '450 g/m²', '32 µm'],
              ['Z600', '600 g/m²', '42 µm'],
            ],
          },
        },
        {
          heading: 'Ortama göre kaplama seçimi',
          paragraphs: [
            'Çinko zamanla tükenerek çeliği korur; bu nedenle kaplama kalınlığı servis ömrünü doğrudan etkiler. ISO 9223, atmosferleri C1’den (çok düşük) CX’e (aşırı) kadar korozivite sınıflarına ayırır. Orta düzeydeki C3 sınıfında çinko kaybı yılda yaklaşık 0,7–2,1 mikrondur.',
          ],
          list: [
            'Kuru iç mekân: Z100 gibi ince kaplamalar çoğu zaman yeterlidir; şekillendirme ve kaynak da kolaylaşır.',
            'Genel dış ortam: Z275 en yaygın başlangıç noktasıdır.',
            'Nemli, endüstriyel veya kıyıya yakın ortam: Z350 ve üzeri ya da çinko-alüminyum-magnezyum kaplamalar değerlendirilmelidir.',
          ],
        },
        {
          heading: 'Daha kalın kaplama her zaman daha iyi değildir',
          paragraphs: [
            'Kalın kaplama keskin bükümlerde çatlamaya daha yatkındır ve punta kaynakta elektrot ömrünü kısaltır. Parça dar yarıçapla bükülecek veya seri kaynaklanacaksa kaplama kütlesi, şekillendirme ve kaynak koşullarıyla birlikte seçilmelidir.',
          ],
        },
        {
          heading: 'Siparişte belirtilmesi gerekenler',
          list: [
            'Çelik kalitesi (ör. DX51D, S350GD)',
            'Kaplama tipi ve kütlesi (ör. +Z275)',
            'Kalınlık, genişlik ve rulo ya da levha tercihi',
            'Kullanım ortamı ve varsa boya, büküm, kaynak işlemleri',
          ],
          note: 'Tablodaki kalınlıklar yaklaşık değerlerdir. Bağlayıcı değerler için EN 10346 standardı ve ürünün kalite sertifikası esas alınmalıdır.',
        },
      ],
    },
    en: {
      title: 'What Do Z100, Z275 and Z600 Mean on Galvanized Steel?',
      excerpt:
        'The Z value in a galvanized steel order states the zinc coating mass. Here is how to read it and which coating suits which environment.',
      category: 'Material Guide',
      imageAlt: 'Galvanized steel coils',
      sections: [
        {
          paragraphs: [
            'When you order galvanized sheet, one value matters as much as grade and thickness: coating mass. In a designation such as DX51D+Z275, “Z” stands for a hot-dip zinc coating and “275” is the total zinc mass on both sides of the sheet, in grams per square metre.',
          ],
        },
        {
          heading: 'Converting the Z value to microns',
          paragraphs: [
            'Because the Z value covers both sides, halve it first and then divide by the density of zinc (about 7.1 g/cm³). For Z275 this gives roughly 20 microns per side. A common mistake is to read 275 as the mass on a single side.',
          ],
          table: {
            head: ['Coating', 'Total mass (both sides)', 'Approx. thickness per side'],
            rows: [
              ['Z100', '100 g/m²', '7 µm'],
              ['Z275', '275 g/m²', '20 µm'],
              ['Z350', '350 g/m²', '25 µm'],
              ['Z450', '450 g/m²', '32 µm'],
              ['Z600', '600 g/m²', '42 µm'],
            ],
          },
        },
        {
          heading: 'Choosing a coating for the environment',
          paragraphs: [
            'Zinc protects steel by being consumed over time, so coating thickness directly affects service life. ISO 9223 sorts atmospheres into corrosivity classes from C1 (very low) to CX (extreme). In the medium class, C3, zinc is lost at about 0.7–2.1 microns per year.',
          ],
          list: [
            'Dry interiors: thin coatings such as Z100 are often enough, and forming and welding are easier.',
            'General outdoor use: Z275 is the most common starting point.',
            'Humid, industrial or near-coastal sites: consider Z350 and above, or a zinc-aluminium-magnesium coating.',
          ],
        },
        {
          heading: 'Thicker is not always better',
          paragraphs: [
            'A thick coating is more prone to cracking at tight bends and shortens electrode life in spot welding. If the part has small bend radii or is welded in volume, choose the coating mass together with the forming and welding conditions.',
          ],
        },
        {
          heading: 'What to state in your order',
          list: [
            'Steel grade (e.g. DX51D, S350GD)',
            'Coating type and mass (e.g. +Z275)',
            'Thickness, width, and coil or sheet',
            'Service environment and any painting, bending or welding',
          ],
          note: 'Thicknesses in the table are approximate. EN 10346 and the material certificate give the binding values.',
        },
      ],
    },
  },
  {
    slug: 'sicak-ve-soguk-haddelenmis-sac-farklari',
    date: '2026-12-23',
    image: '/blog/sicak-soguk-haddelenmis.jpg',
    relatedProducts: [
      { slug: 'sicak-haddelenmis-sac', nameTr: 'Sıcak Haddelenmiş Sac', nameEn: 'Hot Rolled Steel' },
      {
        slug: 'sicak-haddelenmis-asitlenmis-sac',
        nameTr: 'Sıcak Haddelenmiş Asitlenmiş Sac',
        nameEn: 'Pickled Hot Rolled Steel',
      },
      { slug: 'soguk-haddelenmis-sac', nameTr: 'Soğuk Haddelenmiş Sac', nameEn: 'Cold Rolled Steel' },
    ],
    tr: {
      title: 'Sıcak ve Soğuk Haddelenmiş Sac Arasındaki Farklar',
      excerpt:
        'Yüzey, tolerans, kalınlık ve maliyet açısından iki ürünü karşılaştırıyor; asitlenmiş sacın nerede devreye girdiğini açıklıyoruz.',
      category: 'Malzeme Rehberi',
      imageAlt: 'Haddelenmiş çelik sac ruloları',
      sections: [
        {
          paragraphs: [
            'Sıcak ve soğuk haddelenmiş sac aynı slabdan başlar; farkı haddeleme sıcaklığı ve sonrasındaki işlemler yaratır. Doğru seçim, parçanın görünür olup olmayacağına, hangi toleransı istediğine ve nasıl işleneceğine bağlıdır.',
          ],
        },
        {
          heading: 'Üretim farkı',
          paragraphs: [
            'Sıcak haddelemede çelik, yeniden kristalleşme sıcaklığının üzerinde inceltilir. Soğurken yüzeyde tufal adı verilen koyu renkli bir oksit tabakası oluşur.',
            'Soğuk haddelenmiş sac ise tufalı asitle temizlenmiş sıcak rulonun oda sıcaklığında yeniden haddelenmesiyle üretilir. Haddeleme çeliği sertleştirdiği için ardından tavlama ve hafif bir temper haddesi uygulanır.',
          ],
        },
        {
          heading: 'Karşılaştırma',
          table: {
            head: ['Özellik', 'Sıcak haddelenmiş', 'Soğuk haddelenmiş'],
            rows: [
              ['Yüzey', 'Tufallı, mat ve koyu', 'Temiz ve pürüzsüz'],
              ['Kalınlık toleransı', 'Daha geniş', 'Daha dar'],
              ['Tipik kalınlık', 'Orta ve kalın', 'İnce, çoğunlukla 3 mm ve altı'],
              ['Maliyet', 'Daha ekonomik', 'Ek işlemler nedeniyle daha yüksek'],
              ['Yaygın standartlar', 'EN 10025, EN 10111', 'EN 10130'],
              ['Tipik kullanım', 'Konstrüksiyon, şasi, makine gövdesi', 'Beyaz eşya, panel, mobilya, boyalı parça'],
            ],
          },
        },
        {
          heading: 'Ara çözüm: asitlenmiş sac',
          paragraphs: [
            'Sıcak haddelenmiş asitlenmiş sacda tufal temizlenir ve yüzey genellikle yağlanır. Soğuk haddelenmiş sacın dar toleransı gerekmiyor ama lazer kesim, kaynak veya boya için temiz yüzey isteniyorsa dengeli bir seçenektir.',
          ],
        },
        {
          heading: 'Hangisini seçmeli?',
          list: [
            'Taşıyıcı ve görünmeyen parçalarda sıcak haddelenmiş sac',
            'Temiz yüzey isteyen kesim, kaynak ve boya işlerinde asitlenmiş sac',
            'Görünür yüzey, hassas ölçü veya derin çekme gereken parçalarda soğuk haddelenmiş sac',
          ],
          note: 'Her iki ürün de kaplamasızdır. Nemli ortamda pas oluşmaması için kuru depolama, yağlama veya boya planlanmalıdır.',
        },
      ],
    },
    en: {
      title: 'Hot Rolled vs Cold Rolled Steel: What Is the Difference?',
      excerpt:
        'We compare the two on surface, tolerance, thickness and cost, and explain where pickled steel fits in.',
      category: 'Material Guide',
      imageAlt: 'Rolled steel coils',
      sections: [
        {
          paragraphs: [
            'Hot rolled and cold rolled sheet start from the same slab. Rolling temperature and the steps that follow make the difference. The right choice depends on whether the part is visible, the tolerance it needs and how it will be processed.',
          ],
        },
        {
          heading: 'How they are made',
          paragraphs: [
            'In hot rolling, steel is reduced above its recrystallization temperature. As it cools, a dark oxide layer called mill scale forms on the surface.',
            'Cold rolled sheet is made by rolling a pickled hot rolled coil again at room temperature. Rolling hardens the steel, so it is then annealed and given a light temper pass.',
          ],
        },
        {
          heading: 'Side by side',
          table: {
            head: ['Property', 'Hot rolled', 'Cold rolled'],
            rows: [
              ['Surface', 'Scaled, matt and dark', 'Clean and smooth'],
              ['Thickness tolerance', 'Wider', 'Tighter'],
              ['Typical thickness', 'Medium to heavy', 'Thin, mostly 3 mm and below'],
              ['Cost', 'More economical', 'Higher, due to extra processing'],
              ['Common standards', 'EN 10025, EN 10111', 'EN 10130'],
              ['Typical use', 'Structures, chassis, machine frames', 'Appliances, panels, furniture, painted parts'],
            ],
          },
        },
        {
          heading: 'The middle option: pickled steel',
          paragraphs: [
            'Pickled hot rolled sheet has its scale removed and is usually oiled. It is a balanced option when you do not need cold rolled tolerances but want a clean surface for laser cutting, welding or painting.',
          ],
        },
        {
          heading: 'Which one should you choose?',
          list: [
            'Hot rolled for load-bearing and hidden parts',
            'Pickled for cutting, welding and painting that need a clean surface',
            'Cold rolled for visible surfaces, tight dimensions or deep drawing',
          ],
          note: 'Neither product is coated. Plan for dry storage, oiling or paint to prevent rust in humid conditions.',
        },
      ],
    },
  },
  {
    slug: 'magnelis-ve-galvaniz-karsilastirmasi',
    date: '2026-12-23',
    image: '/blog/magnelis-galvaniz.jpg',
    relatedProducts: [
      {
        slug: 'magnelis-zam-kaplamali-celik-sac',
        nameTr: 'Magnelis (ZAM) Kaplamalı Sac',
        nameEn: 'Magnelis (ZAM) Coated Steel',
      },
      { slug: 'galvanizli-sac', nameTr: 'Galvanizli Sac', nameEn: 'Galvanized Steel' },
      { slug: 'aluzinc-sac', nameTr: 'Aluzinc Sac', nameEn: 'Aluzinc Steel' },
    ],
    tr: {
      title: 'Magnelis mi, Galvaniz mi? Dış Ortam İçin Kaplama Seçimi',
      excerpt:
        'Çinko-alüminyum-magnezyum kaplamalar klasik galvanizden nasıl ayrılır, hangi projede farkına değer? Kısa bir karar rehberi.',
      category: 'Kaplama Teknolojileri',
      imageAlt: 'Çinko-alüminyum-magnezyum kaplamalı çelik sac',
      sections: [
        {
          paragraphs: [
            'Güneş enerjisi konstrüksiyonu, tarım yapısı veya kıyıya yakın bir tesis söz konusu olduğunda aynı soru gelir: klasik galvaniz yeterli mi, yoksa magnezyumlu kaplamaya mı geçmeli?',
          ],
        },
        {
          heading: 'Kaplamaların farkı',
          paragraphs: [
            'Klasik sıcak daldırma galvaniz (+Z) neredeyse tamamen çinkodur. Çinko-alüminyum-magnezyum kaplamalarda (+ZM) çinkoya az miktarda alüminyum ve magnezyum eklenir. Her iki aile de EN 10346 kapsamındadır.',
            'Magnelis ve ZAM, bu ailedeki kaplamaların farklı üreticilere ait ticari adlarıdır; alaşım oranları birebir aynı değildir. Bu yüzden siparişte yalnızca ticari adı değil, kaplama tipini ve kütlesini de belirtmek gerekir.',
          ],
        },
        {
          heading: 'Kesik kenarda ne olur?',
          paragraphs: [
            'Sac kesildiğinde veya delindiğinde çelik açığa çıkar. Klasik galvanizde çevredeki çinko kendini feda ederek kenarı korur. Magnezyumlu kaplamalarda korozyon ürünleri kenar üzerinde daha yoğun ve kararlı bir tabaka oluşturur; bu tabaka korozyonun ilerlemesini yavaşlatır. Çok delikli ve boyuna kesilmiş profillerde fark bu nedenle belirginleşir.',
          ],
        },
        {
          heading: 'Hangi projede hangisi?',
          table: {
            head: ['Durum', 'Öne çıkan seçenek'],
            rows: [
              ['İç mekân veya düşük korozyonlu ortam', 'Galvaniz (+Z)'],
              ['Genel dış ortam, bütçe öncelikli', 'Galvaniz, Z275 ve üzeri'],
              ['Kıyıya yakın veya klorürlü ortam', 'Çinko-alüminyum-magnezyum (+ZM)'],
              ['Amonyak etkisindeki hayvancılık yapıları', 'Çinko-alüminyum-magnezyum (+ZM)'],
              ['Çok delikli, bakımı zor konstrüksiyon', 'Çinko-alüminyum-magnezyum (+ZM)'],
            ],
          },
        },
        {
          heading: 'Karar verirken',
          list: [
            'Yalnızca ton fiyatını değil, bakım ve yenileme maliyetini de hesaba katın.',
            'Hedef servis ömrünü ve ortamın korozivite sınıfını baştan tanımlayın.',
            'Toprağa gömülü veya sürekli ıslak kalan parçaları ayrıca değerlendirin.',
          ],
          note: 'Servis ömrü ortam, tasarım ve kaplama kütlesine göre değişir. Garanti beklentisi olan projelerde üreticinin yazılı teyidi alınmalıdır.',
        },
      ],
    },
    en: {
      title: 'Magnelis or Galvanized? Choosing a Coating for Outdoor Use',
      excerpt:
        'How zinc-aluminium-magnesium coatings differ from classic galvanizing, and which projects justify the step up.',
      category: 'Coating Technology',
      imageAlt: 'Zinc-aluminium-magnesium coated steel sheet',
      sections: [
        {
          paragraphs: [
            'Solar mounting structures, farm buildings and near-coastal plants all raise the same question: is classic galvanizing enough, or is it time to move to a magnesium-bearing coating?',
          ],
        },
        {
          heading: 'How the coatings differ',
          paragraphs: [
            'Classic hot-dip galvanizing (+Z) is almost pure zinc. Zinc-aluminium-magnesium coatings (+ZM) add small amounts of aluminium and magnesium. Both families are covered by EN 10346.',
            'Magnelis and ZAM are trade names from different producers within this family, and their alloy ratios are not identical. State the coating type and mass in your order, not only the trade name.',
          ],
        },
        {
          heading: 'What happens at a cut edge?',
          paragraphs: [
            'Cutting or punching exposes bare steel. With classic galvanizing, the surrounding zinc sacrifices itself to protect the edge. With magnesium-bearing coatings, the corrosion products form a denser, more stable layer over the edge, which slows further corrosion. The difference shows most on slit and heavily punched profiles.',
          ],
        },
        {
          heading: 'Which one for which project?',
          table: {
            head: ['Situation', 'Leading option'],
            rows: [
              ['Interior or low-corrosivity environment', 'Galvanized (+Z)'],
              ['General outdoor use, budget first', 'Galvanized, Z275 and above'],
              ['Near-coastal or chloride exposure', 'Zinc-aluminium-magnesium (+ZM)'],
              ['Livestock buildings with ammonia', 'Zinc-aluminium-magnesium (+ZM)'],
              ['Heavily punched, hard-to-maintain structures', 'Zinc-aluminium-magnesium (+ZM)'],
            ],
          },
        },
        {
          heading: 'Before you decide',
          list: [
            'Weigh maintenance and replacement cost, not only the price per tonne.',
            'Define the target service life and corrosivity class at the start.',
            'Assess buried or permanently wet parts separately.',
          ],
          note: 'Service life depends on environment, design and coating mass. If a project needs a warranty, obtain written confirmation from the producer.',
        },
      ],
    },
  },
];

/** En yeni yazı önce. */
export function getBlogPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogLanguage(locale: Locale): BlogLanguage {
  return locale === 'tr' ? 'tr' : 'en';
}

export function formatBlogDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${date}T00:00:00Z`)
  );
}
