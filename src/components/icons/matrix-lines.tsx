import type { SVGProps } from "react";

export function MatrixLines(props: SVGProps<SVGSVGElement>) {
    return (
        <svg height="12" viewBox="0 0 12 12" width="12" xmlns="http://www.w3.org/2000/svg" {...props}>
            <title>Matrix Lines</title>
            <g fill="currentColor">
                <path
                    d="M4.5 7.5L4.5 4.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                />
                <path
                    d="M7.75 4.5L7.75 1.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                />
                <path
                    d="M7.75 10.5L7.75 7.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                />
            </g>
        </svg>
    );
}
