import type { Metadata } from 'next';
import { getPathWithLocale } from '@/lib/i18n/translations';
import ProductSectionWithImage from '@/components/ProductSectionWithImage';

const locale = 'fr';

export const metadata: Metadata = {
  title: 'Profils de tuyaux - Metal X Steel',
  description:
    'Profils de tuyaux en acier ronds, carrés et rectangulaires. Metal X fournit des profils de tuyaux soudés et sans soudure. Nos produits sont fabriqués selon des normes de qualité élevées.',
};

export default function BoruProfilleriPageFR() {
  return (
    <div className="w-full">
      <section className="relative py-20 md:py-32 lg:py-40 overflow-hidden text-white">
        <div className="absolute inset-0">
          <img src="/boru_profil.jpg" alt="Profils de tuyaux" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#3d4f5f]/90 to-[#1a1a5e]/90" />
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 max-w-3xl">Profils de tuyaux</h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl">Profils de tuyaux en acier ronds, carrés et rectangulaires</p>
        </div>
      </section>

      <ProductSectionWithImage src="/boru_profil.jpg" alt="Profils de tuyaux" imagePosition="left">
        <h2 className="text-3xl md:text-4xl font-bold text-[#3d4f5f] mb-6">À propos du produit</h2>
        <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
          <p>
            Nos profils de tuyaux sont produits pour les applications structurelles, les systèmes de transmission,
            l&apos;automobile et l&apos;usage industriel général. Les profils de tuyaux ronds, carrés et rectangulaires
            sont disponibles dans une large gamme de dimensions.
          </p>
          <p>
            Metal X fournit des profils de tuyaux soudés et sans soudure. Nos produits sont fabriqués selon des normes de qualité élevées.
          </p>
        </div>
      </ProductSectionWithImage>

      <ProductSectionWithImage src="/boru_profil.jpg" alt="Profils de tuyaux" imagePosition="right" bgColor="gray">
        <h2 className="text-3xl md:text-4xl font-bold text-[#3d4f5f] mb-8">Limites de production</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-[#3d4f5f] mb-4">Diamètre du tuyau</h3>
            <ul className="space-y-2 text-gray-700">
              <li>Tuyau rond : 10–500 mm</li>
              <li>Carré/rectangulaire : diverses dimensions</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-[#3d4f5f] mb-4">Applications</h3>
            <ul className="space-y-2 text-gray-700">
              <li>Construction métallique</li>
              <li>Systèmes de transmission et de convoyage</li>
              <li>Industrie automobile et mécanique</li>
            </ul>
          </div>
        </div>
      </ProductSectionWithImage>

      <section className="relative py-16 md:py-24 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src="/bizimleiletisimegecin.jpg" alt="Contactez-nous" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#3d4f5f]/80" />
        </div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Contactez-nous</h2>
            <p className="text-xl mb-8 text-gray-100">Contactez-nous pour des informations détaillées et des devis sur nos profils de tuyaux.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={getPathWithLocale('/iletisim', locale)} className="px-8 py-4 bg-white text-[#3d4f5f] font-bold rounded-lg hover:bg-gray-100 transition-colors">Contact</a>
              <a href={getPathWithLocale('/teklif-al', locale)} className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">Demander un devis</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
