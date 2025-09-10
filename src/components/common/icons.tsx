import type { LucideProps } from "lucide-react";

export const Icons = {
    Menu: (props: LucideProps) => (
        <svg
            className="h-6 w-6 text-black-500 dark:text-white-500"
            fill="none"
            viewBox="0 0 18 18"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <title>Menu</title>
            <path
                d="M15 6H3M15 12H3"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.2"
            />
        </svg>
    ),
};
