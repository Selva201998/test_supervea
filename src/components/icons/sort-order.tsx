import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const upPath = "M6.75 8.25L4 11L1.25 8.25";
const downPath = "M6.75 3.75L4 1L1.25 3.75";

export function SortOrder({ order, className }: { order: "asc" | "desc" | null; className?: string }) {
    return (
        <svg
            className={cn("w-2 text-neutral-950", className)}
            fill="none"
            viewBox="0 0 8 12"
            xmlns="http://www.w3.org/2000/svg"
        >
            <title>Sort Order</title>
            <motion.path
                animate={{ d: order === "asc" ? downPath : upPath }}
                className={cn(!order && "opacity-40")}
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
            />
            <motion.path
                animate={{ d: order === "asc" ? upPath : downPath }}
                className="opacity-40"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
            />
        </svg>
    );
}
