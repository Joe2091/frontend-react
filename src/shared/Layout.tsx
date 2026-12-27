import { NavLink, Outlet, ScrollRestoration } from 'react-router';

const navLink =
  'text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:underline underline-offset-8 decoration-2';

/** The frame around every page. */
export function Layout() {
  return (
    <>
      <header className="flex flex-wrap items-baseline gap-x-8 gap-y-2 border-b px-4 py-3">
        <span className="font-semibold">{import.meta.env.VITE_APP_NAME}</span>
        <nav className="flex gap-4 text-sm" aria-label="Main">
          <NavLink className={navLink} to="/" end>
            Home
          </NavLink>
          <NavLink className={navLink} to="/users">
            Users
          </NavLink>
        </nav>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-8">
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  );
}
