import { Page } from '../../shared/Page.tsx';
import { TextLink } from '../../shared/TextLink.tsx';

export function HomePage() {
  return (
    <Page title="Home">
      <p>
        Your app starts here. Edit <code>src/features/home/HomePage.tsx</code> to change
        this page, or look at the <TextLink to="/users">example users page</TextLink>.
      </p>
    </Page>
  );
}
