"use client";

import type { ReactNode } from "react";
import TableOfContents from "./table-of-contents";

interface Section {
    id: string;
    title: string;
}

interface Props {
    children: ReactNode;
    sections: Section[];
}

export default function DocsLayout({ sections, children }: Props) {
    return (
        <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                {/* CONTENT */}
                <article className="col-span-9 space-y-12 lg:col-span-9">{children}</article>

                {/* TOC */}
                <aside className="hidden font-mono text-xs lg:col-span-3 lg:block">
                    <TableOfContents sections={sections} />
                </aside>
            </div>
        </div>
    );
}
