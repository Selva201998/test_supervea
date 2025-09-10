import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function MaxWidthWrapper({ className, children }: { className?: string; children: ReactNode }) {
    return <div className={cn("container mx-auto px-4 lg:px-12", className)}>{children}</div>;
}
