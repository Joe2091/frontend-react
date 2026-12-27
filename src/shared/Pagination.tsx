import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { buttonVariants } from './ui/button.tsx';

interface PaginationProps {
  page: number;
  pageCount: number;
}

/** Links between pages. The page is kept in the address, so it survives a refresh. */
export function Pagination({ page, pageCount }: PaginationProps) {
  if (pageCount <= 1) return null;

  // Links that look like buttons: they go somewhere, so they stay links underneath.
  const link = buttonVariants({ variant: 'outline' });
  return (
    <nav className="grid grid-cols-3 items-center pt-4 text-sm" aria-label="Pages">
      {page > 1 && (
        <Link className={`${link} justify-self-start`} to={`?page=${page - 1}`}>
          <ChevronLeft aria-hidden />
          Previous
        </Link>
      )}
      <span className="col-start-2 text-center text-muted-foreground">
        Page {page} of {pageCount}
      </span>
      {page < pageCount && (
        <Link className={`${link} justify-self-end`} to={`?page=${page + 1}`}>
          Next
          <ChevronRight aria-hidden />
        </Link>
      )}
    </nav>
  );
}
