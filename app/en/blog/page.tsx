import BlogListPage from '@/components/BlogListPage';
import { getBlogListMetadata } from '@/lib/blogMetadata';

export const metadata = getBlogListMetadata('en');

export default function Page() {
  return <BlogListPage locale="en" />;
}
