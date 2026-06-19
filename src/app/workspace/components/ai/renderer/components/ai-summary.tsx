"use client";

export default function AISummary({ title, content }: { title?: string; content: string }) {
    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            {title && <h4 className="mb-1 font-semibold text-gray-900 text-sm">{title}</h4>}
            <p className="text-gray-700 text-sm leading-relaxed">{content}</p>
        </div>
    );
}
