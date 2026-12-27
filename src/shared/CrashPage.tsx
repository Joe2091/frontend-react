import { Page } from './Page.tsx';

/** Shown instead of a blank screen when a page fails unexpectedly. */
export function CrashPage() {
  return (
    <Page title="Something went wrong">
      <p>This page stopped working. Reloading it usually helps.</p>
      <button
        type="button"
        onClick={() => {
          window.location.reload();
        }}
      >
        Reload
      </button>
    </Page>
  );
}
