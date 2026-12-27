import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { createMemoryRouter, type RouteObject } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { routes as appRoutes } from '../../src/app.tsx';
import { createQueryClient } from '../../src/shared/query-client.ts';

/** Shows the whole app at an address, as if the user had just opened it. */
export function renderApp(address: string, routes: RouteObject[] = appRoutes) {
  const queryClient = createQueryClient();
  // Retries still happen, without the wait between them.
  queryClient.setDefaultOptions({
    queries: { ...queryClient.getDefaultOptions().queries, retryDelay: 0 },
  });
  const router = createMemoryRouter(routes, { initialEntries: [address] });
  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return router;
}
