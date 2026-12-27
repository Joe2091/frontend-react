import { Link } from 'react-router';
import styles from './Pagination.module.css';

interface PaginationProps {
  page: number;
  pageCount: number;
}

/** Links between pages. The page is kept in the address, so it survives a refresh. */
export function Pagination({ page, pageCount }: PaginationProps) {
  if (pageCount <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="Pages">
      {page > 1 && <Link to={`?page=${page - 1}`}>Previous</Link>}
      <span>
        Page {page} of {pageCount}
      </span>
      {page < pageCount && <Link to={`?page=${page + 1}`}>Next</Link>}
    </nav>
  );
}
