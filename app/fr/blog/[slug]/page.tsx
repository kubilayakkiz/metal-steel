import type { Metadata } from 'next';
import BlogPostPage from '@/components/BlogPostPage';
import { blogStaticParams, getBlogPostMetadata } from '@/lib/blogMetadata';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = blogStaticParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getBlogPostMetadata((await params).slug, 'fr');
}

export default async function Page({ params }: Props) {
  return <BlogPostPage slug={(await params).slug} locale="fr" />;
}
