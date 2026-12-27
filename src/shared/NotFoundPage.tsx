import { Page } from './Page.tsx';
import { TextLink } from './TextLink.tsx';

export function NotFoundPage() {
  return (
    <Page title="Page not found">
      <p>
        There is nothing at this address. <TextLink to="/">Go to the home page</TextLink>
      </p>
    </Page>
  );
}
