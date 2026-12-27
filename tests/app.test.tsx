import { screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { routes } from '../src/app.tsx';
import { renderApp } from './support/render-app.tsx';

describe('app', () => {
  it('opens on the home page and names the browser tab', async () => {
    renderApp('/');
    expect(await screen.findByRole('heading', { name: 'Home' })).toBeVisible();
    expect(document.title).toBe(`Home · ${import.meta.env.VITE_APP_NAME}`);
  });

  it('says so when an address does not exist, and offers a way back', async () => {
    renderApp('/nope');
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeVisible();
    await userEvent.click(screen.getByRole('link', { name: 'Go to the home page' }));
    expect(await screen.findByRole('heading', { name: 'Home' })).toBeVisible();
  });

  it('keeps the navigation when a page crashes', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const crashingPage = {
      path: '/crash',
      Component: () => {
        throw new Error('secret detail');
      },
    };
    const [layout] = routes;
    const [pages] = layout?.children ?? [];
    renderApp('/crash', [
      {
        ...layout,
        index: false,
        children: [{ ...pages, index: false, children: [crashingPage] }],
      },
    ]);
    expect(
      await screen.findByRole('heading', { name: 'Something went wrong' }),
    ).toBeVisible();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeVisible();
    expect(screen.queryByText(/secret detail/)).not.toBeInTheDocument();
    vi.restoreAllMocks();
  });
});
