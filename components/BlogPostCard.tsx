import { formatBlogDate, getBlogLanguage, type BlogPost } from '@/lib/blog';
import { getPathWithLocale, getTranslations, type Locale } from '@/lib/i18n/translations';

export default function BlogPostCard({
  post,
  locale,
  headingLevel: Heading = 'h2',
}: {
  post: BlogPost;
  locale: Locale;
  headingLevel?: 'h2' | 'h3';
}) {
  const language = getBlogLanguage(locale);
  const copy = post[language];

  return (
    <a
      href={getPathWithLocale(`/blog/${post.slug}`, locale)}
      className="group flex flex-col overflow-hidden rounded-lg bg-white border border-gray-200 hover:border-[#3d4f5f] hover:shadow-md transition-all"
    >
      <div className="aspect-[8/5] overflow-hidden">
        <img
          src={post.image}
          alt={copy.imageAlt}
          width={1600}
          height={1000}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      {/* Yazılar Türkçe ya da İngilizcedir; Arapça sayfada da soldan sağa okunur. */}
      <div dir="ltr" className="p-6 flex flex-col flex-grow">
        <p className="text-sm text-gray-600 mb-2">
          <span lang={language}>{copy.category}</span>
          <span aria-hidden="true"> · </span>
          <time dir="auto" dateTime={post.date}>{formatBlogDate(post.date, locale)}</time>
        </p>
        <Heading lang={language} className="text-xl font-bold text-[#3d4f5f] mb-3">
          {copy.title}
        </Heading>
        <p lang={language} className="text-gray-600 mb-4 flex-grow">
          {copy.excerpt}
        </p>
        <span className="font-semibold text-[#3d4f5f] group-hover:underline">
          {getTranslations(locale).common.readMore}
        </span>
      </div>
    </a>
  );
}
