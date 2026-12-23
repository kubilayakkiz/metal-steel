import { notFound } from 'next/navigation';
import BlogPostCard from '@/components/BlogPostCard';
import {
  blogUi,
  formatBlogDate,
  getBlogLanguage,
  getBlogPost,
  getBlogPosts,
  type BlogSection,
} from '@/lib/blog';
import { COMPANY_NAME, SITE_URL } from '@/lib/contact-departments';
import { getPathWithLocale, getTranslations, type Locale } from '@/lib/i18n/translations';

function Section({ section }: { section: BlogSection }) {
  return (
    <section className="space-y-4">
      {section.heading && (
        <h2 className="text-2xl md:text-3xl font-bold text-[#3d4f5f]">{section.heading}</h2>
      )}
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.table && (
        <div
          className="overflow-x-auto rounded-lg border border-gray-200"
          tabIndex={0}
          role="region"
          aria-label={section.heading}
        >
          <table className="w-full text-left text-sm md:text-base">
            <thead className="bg-gray-100 text-[#3d4f5f]">
              <tr>
                {section.table.head.map((cell) => (
                  <th key={cell} scope="col" className="px-3 py-3 md:px-4 font-bold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map(([label, ...cells]) => (
                <tr key={label} className="border-t border-gray-200 align-top">
                  <th scope="row" className="px-3 py-3 md:px-4 font-semibold text-gray-900">
                    {label}
                  </th>
                  {cells.map((cell, index) => (
                    <td key={index} className="px-3 py-3 md:px-4">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.list && (
        <ul className="list-disc ps-6 space-y-2">
          {section.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {section.note && (
        <p className="rounded-lg bg-gray-50 p-4 text-base text-gray-600">{section.note}</p>
      )}
    </section>
  );
}

export default function BlogPostPage({ slug, locale }: { slug: string; locale: Locale }) {
  const post = getBlogPost(slug);
  if (!post) notFound();

  const ui = blogUi[locale];
  const { common } = getTranslations(locale);
  const language = getBlogLanguage(locale);
  const copy = post[language];
  const path = (p: string) => getPathWithLocale(p, locale);
  const otherPosts = getBlogPosts()
    .filter((other) => other.slug !== slug)
    .slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: copy.title,
    description: copy.excerpt,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.date,
    inLanguage: language,
    mainEntityOfPage: `${SITE_URL}${getPathWithLocale(`/blog/${slug}`, language)}`,
    author: { '@type': 'Organization', name: COMPANY_NAME, url: SITE_URL },
    publisher: { '@type': 'Organization', name: COMPANY_NAME, url: SITE_URL },
  };

  return (
    <div className="ltr-content w-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <header className="relative py-20 md:py-28 overflow-hidden text-white">
          <div className="absolute inset-0">
            <img src={post.image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#3d4f5f]/90 to-[#1a1a5e]/90" />
          </div>
          <div className="relative container mx-auto px-4">
            {/* Yazılar Türkçe ya da İngilizcedir; Arapça sayfada da soldan sağa okunur. */}
            <div dir="ltr" className="max-w-3xl mx-auto">
              <a href={path('/blog')} className="inline-block py-2 mb-4 text-gray-100 underline hover:text-white">
                {ui.allPosts}
              </a>
              <h1 lang={language} className="text-3xl md:text-5xl font-bold mb-4">
                {copy.title}
              </h1>
              <p className="text-gray-100">
                <span lang={language}>{copy.category}</span>
                <span aria-hidden="true"> · </span>
                <time dir="auto" dateTime={post.date}>{formatBlogDate(post.date, locale)}</time>
              </p>
            </div>
          </div>
        </header>

        <div className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div lang={language} className="max-w-3xl mx-auto space-y-10 text-lg leading-relaxed text-gray-700">
              {copy.sections.map((section, index) => (
                <Section key={index} section={section} />
              ))}
            </div>
          </div>
        </div>
      </article>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-[#3d4f5f] mb-6 text-center">{ui.relatedProducts}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {post.relatedProducts.map((product) => (
              <a
                key={product.slug}
                href={path(`/urunler/${product.slug}`)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-[#3d4f5f] font-medium hover:border-[#3d4f5f] hover:shadow-sm transition-all"
              >
                {locale === 'tr' ? product.nameTr : product.nameEn}
              </a>
            ))}
          </div>
        </div>
      </section>

      {otherPosts.length > 0 && (
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[#3d4f5f] mb-8 text-center">{ui.otherPosts}</h2>
            <div className="flex flex-wrap justify-center gap-8">
              {otherPosts.map((other) => (
                <div key={other.slug} className="w-full max-w-md md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)] flex">
                  <BlogPostCard post={other} locale={locale} headingLevel="h3" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="relative py-16 md:py-24 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src="/bizimleiletisimegecin.jpg" alt="" loading="lazy" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#3d4f5f]/80" />
        </div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{common.contactUs}</h2>
            <p className="text-xl mb-8 text-gray-100">{ui.ctaText}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={path('/teklif-al')}
                className="px-8 py-4 bg-white text-[#3d4f5f] font-bold rounded-lg hover:bg-gray-100 transition-colors"
              >
                {common.getQuote}
              </a>
              <a
                href={path('/iletisim')}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors"
              >
                {common.contact}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
