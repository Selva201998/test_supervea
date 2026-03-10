"use client";

export default function AISummary({
  title,
  content,
}: {
  title?: string;
  content: string;
}) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      {title && (
        <h4 className="text-sm font-semibold text-gray-900 mb-1">{title}</h4>
      )}
      <p className="text-sm text-gray-700 leading-relaxed">{content}</p>
    </div>
  );
}
