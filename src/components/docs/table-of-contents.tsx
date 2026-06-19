"use client";

import { useEffect, useState } from "react";

type Section = {
  id: string;
  title: string;
};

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
      },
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
      <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-gray-500">
        On This Page
      </p>

      <nav className="space-y-3 border-l border-gray-200 pl-4">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`block transition-colors ${
              activeId === section.id
                ? "text-black font-medium"
                : "text-gray-500 hover:text-black"
            }`}
          >
            {section.title}
          </a>
        ))}
      </nav>
    </div>
  );
}
