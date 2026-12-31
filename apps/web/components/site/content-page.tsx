import type { ReactNode } from 'react';

type ContentPageProperties = Readonly<{
  children: ReactNode;
  introduction: string;
  title: string;
}>;

export function ContentPage({
  children,
  introduction,
  title,
}: ContentPageProperties) {
  return (
    <main>
      <header className="page-title pad">
        <h1>{title}</h1>
        <p className="big">{introduction}</p>
      </header>
      <div className="prose pad">{children}</div>
    </main>
  );
}
