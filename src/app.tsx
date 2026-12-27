import type { RouteObject } from 'react-router';
import { HomePage } from './features/home/HomePage.tsx';
import { UsersPage } from './features/users/UsersPage.tsx';
import { CrashPage } from './shared/CrashPage.tsx';
import { Layout } from './shared/Layout.tsx';
import { NotFoundPage } from './shared/NotFoundPage.tsx';

/** Every page and its address. Links between them are in shared/Layout.tsx. */
export const routes: RouteObject[] = [
  {
    Component: Layout,
    ErrorBoundary: CrashPage,
    children: [
      {
        // Keeps the navigation on screen when a single page crashes.
        ErrorBoundary: CrashPage,
        children: [
          { index: true, Component: HomePage },
          { path: 'users', Component: UsersPage },
          { path: '*', Component: NotFoundPage },
        ],
      },
    ],
  },
];
