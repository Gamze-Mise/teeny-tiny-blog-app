import BlogCard from './components/BlogCard';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import Pagination from './components/Pagination';
import { searchPosts } from '@/lib/api';
import { getTotalPages } from '@/lib/utils';
import styles from './styles.module.css';

export const metadata = {
  title: 'Blog',
  description: 'Browse the latest articles and stories on Teeny Tiny Blog.',
};

const POSTS_PER_PAGE = 10;

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const query = params.q ?? '';
  const currentPage = Math.max(1, Number(params.page) || 1);
  const skip = (currentPage - 1) * POSTS_PER_PAGE;

  let posts = [];
  let total = 0;

  try {
    const data = await searchPosts(query, { limit: POSTS_PER_PAGE, skip });
    posts = data.posts;
    total = data.total;
  } catch {
    return (
      <div className={styles.errorState}>
        <h2>Unable to load articles</h2>
        <p>We couldn&apos;t fetch blog posts right now. Please try again later.</p>
      </div>
    );
  }

  const totalPages = getTotalPages(total, POSTS_PER_PAGE);

  if (currentPage > totalPages && totalPages > 0) {
    const { redirect } = await import('next/navigation');
    const queryParam = query ? `&q=${encodeURIComponent(query)}` : '';
    redirect(`/?page=${totalPages}${queryParam}`);
  }

  return (
    <>
      <Hero postCount={total} />
      <SearchBar defaultValue={query} />

      {query && (
        <p className={styles.resultsInfo}>
          {total} result{total !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
        </p>
      )}

      {posts.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No articles found{query ? ` for "${query}"` : ''}.</p>
          {query && (
            <a href="/" className={styles.clearSearch}>
              Clear search
            </a>
          )}
        </div>
      ) : (
        <div className={styles.blogsContainer}>
          {posts.map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        query={query}
      />
    </>
  );
}
