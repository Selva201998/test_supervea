export function Tick({ className }: { className: string }) {
    return (
        <svg
            className={className}
            fill="none"
            height="14"
            shapeRendering="geometricPrecision"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            width="14"
        >
            <title>Tick</title>
            <path d="M20 6L9 17l-5-5" />
        </svg>
    );
}
