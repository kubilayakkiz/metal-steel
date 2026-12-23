import type { Metadata } from 'next';
import { getPathWithLocale } from '@/lib/i18n/translations';
import ProductSectionWithImage from '@/components/ProductSectionWithImage';

const locale = 'ar';

export const metadata: Metadata = {
  title: 'ملفات الأنابيب - Metal X Steel',
  description:
    'ملفات أنابيب فولاذية دائرية ومربعة ومستطيلة. توفر Metal X ملفات أنابيب ملحومة وبدون لحام. تُصنع منتجاتنا وفق معايير جودة عالية.',
};

export default function BoruProfilleriPageAR() {
  return (
    <div className="w-full">
      <section className="relative py-20 md:py-32 lg:py-40 overflow-hidden text-white">
        <div className="absolute inset-0">
          <img src="/boru_profil.jpg" alt="ملفات الأنابيب" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#3d4f5f]/90 to-[#1a1a5e]/90" />
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 max-w-3xl">ملفات الأنابيب</h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl">ملفات أنابيب فولاذية دائرية ومربعة ومستطيلة</p>
        </div>
      </section>

      <ProductSectionWithImage src="/boru_profil.jpg" alt="ملفات الأنابيب" imagePosition="left">
        <h2 className="text-3xl md:text-4xl font-bold text-[#3d4f5f] mb-6">عن المنتج</h2>
        <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
          <p>
            تُنتج ملفات الأنابيب لدينا للتطبيقات الإنشائية وأنظمة النقل والصناعة التحويلية والاستخدام الصناعي العام.
            تتوفر ملفات الأنابيب الدائرية والمربعة والمستطيلة بمجموعة واسعة من الأحجام.
          </p>
          <p>
            توفر Metal X ملفات أنابيب ملحومة وبدون لحام. تُصنع منتجاتنا وفق معايير جودة عالية.
          </p>
        </div>
      </ProductSectionWithImage>

      <ProductSectionWithImage src="/boru_profil.jpg" alt="ملفات الأنابيب" imagePosition="right" bgColor="gray">
        <h2 className="text-3xl md:text-4xl font-bold text-[#3d4f5f] mb-8">حدود الإنتاج</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-[#3d4f5f] mb-4">قطر الأنبوب</h3>
            <ul className="space-y-2 text-gray-700">
              <li>أنبوب دائري: 10–500 ملم</li>
              <li>مربع/مستطيل: أحجام مختلفة</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-[#3d4f5f] mb-4">التطبيقات</h3>
            <ul className="space-y-2 text-gray-700">
              <li>الإنشاءات المعدنية</li>
              <li>أنظمة النقل والنقل</li>
              <li>صناعة السيارات والآلات</li>
            </ul>
          </div>
        </div>
      </ProductSectionWithImage>

      <section className="relative py-16 md:py-24 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src="/bizimleiletisimegecin.jpg" alt="اتصل بنا" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#3d4f5f]/80" />
        </div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">اتصل بنا</h2>
            <p className="text-xl mb-8 text-gray-100">اتصل بنا للحصول على معلومات تفصيلية وعروض أسعار لملفات الأنابيب.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={getPathWithLocale('/iletisim', locale)} className="px-8 py-4 bg-white text-[#3d4f5f] font-bold rounded-lg hover:bg-gray-100 transition-colors">اتصل</a>
              <a href={getPathWithLocale('/teklif-al', locale)} className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">اطلب عرض سعر</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
