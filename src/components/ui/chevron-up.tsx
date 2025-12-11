import type * as React from "react";

export function ChevronUpIcon({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    className,
    ...props
}: React.SVGProps<SVGSVGElement> & {
    size?: number;
    color?: string;
    strokeWidth?: number;
}) {
    return (
        <svg
            className={className}
            fill="none"
            height={size}
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
            viewBox="0 0 24 24"
            width={size}
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <title>Lucide Chevron Up</title>
            <path d="m18 15l-6-6l-6 6" />
        </svg>
    );
}
