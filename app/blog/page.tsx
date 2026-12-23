import BlogListPage from '@/components/BlogListPage';
import { getBlogListMetadata } from '@/lib/blogMetadata';

export const metadata = getBlogListMetadata('tr');

export default function Page() {
  return <BlogListPage locale="tr" />;
}
