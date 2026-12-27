import { NavLink, Outlet, ScrollRestoration } from 'react-router';
import styles from './Layout.module.css';

/** The frame around every page. */
export function Layout() {
  return (
    <>
      <header className={styles.header}>
        <span className={styles.name}>{import.meta.env.VITE_APP_NAME}</span>
        <nav className={styles.nav} aria-label="Main">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/users">Users</NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  );
}
