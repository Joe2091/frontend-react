import { useEffect, type ReactNode } from 'react';

interface PageProps {
  title: string;
  children: ReactNode;
}

/** A page's heading and contents. Also names the browser tab. */
export function Page({ title, children }: PageProps) {
  useEffect(() => {
    document.title = `${title} · ${import.meta.env.VITE_APP_NAME}`;
  }, [title]);

  return (
    <>
      <h1>{title}</h1>
      {children}
    </>
  );
}
