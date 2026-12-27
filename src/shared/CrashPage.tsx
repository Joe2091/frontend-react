import { Page } from './Page.tsx';
import { Button } from './ui/button.tsx';

/** Shown instead of a blank screen when a page fails unexpectedly. */
export function CrashPage() {
  return (
    <Page title="Something went wrong">
      <p>This page stopped working. Reloading it usually helps.</p>
      <Button
        onClick={() => {
          window.location.reload();
        }}
      >
        Reload
      </Button>
    </Page>
  );
}
