import { Link } from 'react-router';
import { Page } from '../../shared/Page.tsx';

export function HomePage() {
  return (
    <Page title="Home">
      <p>
        Your app starts here. Edit <code>src/features/home/HomePage.tsx</code> to change
        this page, or look at the <Link to="/users">example users page</Link>.
      </p>
    </Page>
  );
}
