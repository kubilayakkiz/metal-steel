import BlogPostCard from '@/components/BlogPostCard';
import { blogUi, getBlogPosts } from '@/lib/blog';
import type { Locale } from '@/lib/i18n/translations';

export default function BlogListPage({ locale }: { locale: Locale }) {
  const ui = blogUi[locale];

  return (
    <div className="ltr-content w-full">
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#3d4f5f] to-[#1a1a5e] text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{ui.title}</h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl">{ui.subtitle}</p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {getBlogPosts().map((post) => (
              <BlogPostCard key={post.slug} post={post} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
