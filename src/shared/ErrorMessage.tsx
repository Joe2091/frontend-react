import { CircleAlert } from 'lucide-react';
import { Alert, AlertAction, AlertTitle } from './ui/alert.tsx';
import { Button } from './ui/button.tsx';

interface ErrorMessageProps {
  error: Error;
  onRetry?: () => void;
}

/** Shows a problem where it happened, and is read out by screen readers. */
export function ErrorMessage({ error, onRetry }: ErrorMessageProps) {
  return (
    <Alert variant="destructive">
      <CircleAlert aria-hidden />
      <AlertTitle>{error.message}</AlertTitle>
      {onRetry && (
        <AlertAction>
          <Button variant="outline" size="xs" onClick={onRetry}>
            Try again
          </Button>
        </AlertAction>
      )}
    </Alert>
  );
}
