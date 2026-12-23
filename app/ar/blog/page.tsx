import BlogListPage from '@/components/BlogListPage';
import { getBlogListMetadata } from '@/lib/blogMetadata';

export const metadata = getBlogListMetadata('ar');

export default function Page() {
  return <BlogListPage locale="ar" />;
}
