import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ExpandingArrow } from "@/components/icons/expanding-arrow";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

export const contentHeadingClassName = "text-xs uppercase text-neutral-500 dark:text-white/60";
export const contentTitleClassName = "font-medium text-neutral-700 text-sm dark:text-white";

export const contentLinkCardClassName =
    "group rounded-[8px] p-2 transition-colors hover:bg-neutral-100/70 active:bg-neutral-100 dark:hover:bg-white/[0.15] dark:active:bg-white/20";

export function ContentLinkCard({
    icon,
    title,
    description,
    descriptionLines = 1,
    className,
    showArrow,
    ...rest
}: {
    icon?: ReactNode;
    title: string;
    description?: string;
    descriptionLines?: 1 | 2;
    showArrow?: boolean;
} & ComponentProps<typeof Link>) {
    return (
        <NavigationMenuLink asChild>
            <Link className={cn(contentLinkCardClassName, className)} {...rest}>
                <div className="flex items-center justify-between gap-4">
                    {icon}
                    <div className="flex-1">
                        <p className="font-medium text-neutral-700 text-sm dark:text-white">{title}</p>
                        {description && (
                            <p
                                className={cn(
                                    "whitespace-normal break-words text-neutral-500 text-xs dark:text-white/60"
                                    // ["line-clamp-1", "line-clamp-2"][descriptionLines - 1]
                                )}
                            >
                                {description}
                            </p>
                        )}
                    </div>
                    {showArrow && (
                        <ExpandingArrow className="invisible -ml-6 h-4 w-4 text-neutral-700 group-aria-selected:visible sm:group-hover:visible dark:text-white/80" />
                    )}
                </div>
            </Link>
        </NavigationMenuLink>
    );
}
