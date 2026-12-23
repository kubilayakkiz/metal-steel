import BlogListPage from '@/components/BlogListPage';
import { getBlogListMetadata } from '@/lib/blogMetadata';

export const metadata = getBlogListMetadata('fr');

export default function Page() {
  return <BlogListPage locale="fr" />;
}
