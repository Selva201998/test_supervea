"use client";

import { useEffect, useState } from "react";

interface Section {
    id: string;
    title: string;
}

export default function TableOfContents({ sections }: { sections: Section[] }) {
    const [activeId, setActiveId] = useState("");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);

                if (visible) {
                    setActiveId(visible.target.id);
                }
            },
            {
                rootMargin: "-20% 0px -70% 0px",
            }
        );

        sections.forEach((section) => {
            const element = document.getElementById(section.id);

            if (element) {
                observer.observe(element);
            }
        });

        return () => observer.disconnect();
    }, [sections]);

    return (
        <div className="sticky top-28">
            <p className="mb-6 font-semibold text-gray-500 text-xs uppercase tracking-widest">On This Page</p>

            <nav className="space-y-3 border-gray-200 border-l pl-4">
                {sections.map((section) => (
                    <a
                        className={`block transition-colors ${
                            activeId === section.id ? "font-medium text-black" : "text-gray-500 hover:text-black"
                        }`}
                        href={`#${section.id}`}
                        key={section.id}
                    >
                        {section.title}
                    </a>
                ))}
            </nav>
        </div>
    );
}
