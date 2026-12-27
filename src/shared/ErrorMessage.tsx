import styles from './ErrorMessage.module.css';

interface ErrorMessageProps {
  error: Error;
  onRetry?: () => void;
}

/** Shows a problem where it happened, and is read out by screen readers. */
export function ErrorMessage({ error, onRetry }: ErrorMessageProps) {
  return (
    <div className={styles.box} role="alert">
      <p>{error.message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
