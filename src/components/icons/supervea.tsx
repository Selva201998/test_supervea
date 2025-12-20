import { cn } from "@/lib/utils";

export default function Supervea({ className }: { className?: string; fill?: string; size?: number }) {
    return (
        <h1 className={cn(className, "m-auto flex items-center justify-center text-center font-bold text-4xl")}>S</h1>
    );
}
