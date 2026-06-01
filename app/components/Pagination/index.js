import Link from 'next/link';
import styles from './pagination.module.css';

export default function Pagination({ currentPage, totalPages, query = '' }) {
  if (totalPages <= 1) return null;

  const queryParam = query ? `&q=${encodeURIComponent(query)}` : '';

  const pages = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      {currentPage > 1 ? (
        <Link
          href={`/?page=${currentPage - 1}${queryParam}`}
          className={styles.navButton}
          aria-label="Previous page"
        >
          ← Prev
        </Link>
      ) : (
        <span className={styles.navButtonDisabled}>← Prev</span>
      )}

      <div className={styles.pages}>
        {start > 1 && (
          <>
            <Link href={`/?page=1${queryParam}`} className={styles.page}>
              1
            </Link>
            {start > 2 && <span className={styles.ellipsis}>…</span>}
          </>
        )}

        {pages.map((page) => (
          <Link
            key={page}
            href={`/?page=${page}${queryParam}`}
            className={page === currentPage ? styles.pageActive : styles.page}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </Link>
        ))}

        {end < totalPages && (
          <>
            {end < totalPages - 1 && <span className={styles.ellipsis}>…</span>}
            <Link href={`/?page=${totalPages}${queryParam}`} className={styles.page}>
              {totalPages}
            </Link>
          </>
        )}
      </div>

      {currentPage < totalPages ? (
        <Link
          href={`/?page=${currentPage + 1}${queryParam}`}
          className={styles.navButton}
          aria-label="Next page"
        >
          Next →
        </Link>
      ) : (
        <span className={styles.navButtonDisabled}>Next →</span>
      )}
    </nav>
  );
}
