"use client";

import { ReactNode } from "react";
import TableOfContents from "./table-of-contents";

type Section = {
  id: string;
  title: string;
};

type Props = {
  sections: Section[];
  children: ReactNode;
};

export default function DocsLayout({ sections, children }: Props) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* CONTENT */}
        <article className="lg:col-span-9 col-span-9 space-y-12">
          {children}
        </article>

        {/* TOC */}
        <aside className="hidden lg:block lg:col-span-3 font-mono text-xs">
          <TableOfContents sections={sections} />
        </aside>
      </div>
    </div>
  );
}
