import { Link as NavigationMenuLink } from "@radix-ui/react-navigation-menu";
import Link from "next/link";
import { Calendar } from "@/components/icons/calender";
import { ChatBubble } from "@/components/icons/chat-bubble";
import { ExpandingArrow } from "@/components/icons/expanding-arrow";
import { InboxStack } from "@/components/icons/inbox-stack";
import { Magic } from "@/components/icons/magic";
import { Rocket } from "@/components/icons/rocket";
import { ShieldCheck } from "@/components/icons/shield-check";
import { UserGroup } from "@/components/icons/user-group";
import { Grid } from "@/components/ui/grid";
import { cn } from "@/lib/utils";
import { contentHeadingClassName } from "./shared";

const FEATURES = [
    {
        icon: ChatBubble,
        title: "AI Chat Assistant",
        description: "Intelligent daily support for everyone on your team.",
        href: "/features/chat",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "large" as const,
        isHero: true,
    },
    {
        icon: Magic,
        title: "Smart Task Management",
        description: "Intelligently prioritizes and organizes your daily tasks.",
        href: "/features/workflows",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "medium" as const,
    },
    {
        icon: Rocket,
        title: "Strategic Insights",
        description: "Provides data-driven recommendations for better productivity.",
        href: "/features/api",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "medium" as const,
    },
    {
        icon: ShieldCheck,
        title: "Travel Planning",
        description: "Seamlessly coordinates travel arrangements and itineraries.",
        href: "/features/security",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "medium" as const,
    },
    {
        icon: UserGroup,
        title: "Goal Tracking",
        description: "Monitors progress towards weekly and monthly objectives.",
        href: "/features/collaboration",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: InboxStack,
        title: "Reminder System",
        description: "Proactive notifications for important deadlines.",
        href: "/features/documents",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: Calendar,
        title: "Scheduling Management",
        description: "Optimizes meeting schedules and time blocks.",
        href: "/features/calendar",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
];

const MAGIC_NUMBER = -14;
const DOT_PATTERN_SIZE = 20;
const FIRST_ROW_CARDS_COUNT = 4;
const SECOND_ROW_START_INDEX = 4;

const FeaturesContent = () => {
    return (
        <div className="w-[800px] p-5">
            <div className="mb-4">
                <p className={cn(contentHeadingClassName, "mb-2")}>Platform Features</p>
                <p className="text-neutral-600 text-sm dark:text-white/60">
                    Everything you need to work smarter, faster, and more efficiently.
                </p>
            </div>

            <div className="grid grid-cols-6 grid-rows-4 gap-3">
                {FEATURES.filter((f) => f.isHero).map(({ icon: Icon, title, description, href, iconClassName }) => (
                    <NavigationMenuLink asChild key={title}>
                        <Link
                            className={cn(
                                "group relative isolate z-0 col-span-3 row-span-3 flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200/50 bg-gradient-to-br from-white via-neutral-50/50 to-neutral-100/30 px-6 py-4 transition-all duration-300 hover:shadow-neutral-200/50 hover:shadow-xs",
                                "dark:border-white/10 dark:from-neutral-900 dark:via-neutral-800/50 dark:to-neutral-700/30 dark:hover:shadow-neutral-900/50"
                            )}
                            href={href}
                        >
                            {/* Animated Grid Background */}
                            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]">
                                    <Grid
                                        cellSize={32}
                                        className="translate-y-4 text-neutral-300/40 transition-transform duration-700 ease-out group-hover:translate-y-0 dark:text-neutral-600/30"
                                        patternOffset={[0, MAGIC_NUMBER]}
                                    />
                                </div>
                                {/* Gradient Overlay */}
                                <div
                                    className={cn(
                                        "absolute inset-0 opacity-20 blur-3xl",
                                        "bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-pink-400/20"
                                    )}
                                />
                                {/* Floating Dots */}
                                <div className="absolute inset-0">
                                    <div className="absolute top-4 right-6 h-2 w-2 animate-pulse rounded-full bg-blue-400/30" />
                                    <div className="absolute top-12 right-12 h-1 w-1 animate-pulse rounded-full bg-purple-400/40 delay-300" />
                                    <div className="absolute bottom-8 left-8 h-1.5 w-1.5 animate-pulse rounded-full bg-pink-400/30 delay-700" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="relative flex items-start gap-5">
                                <div className="shrink-0 rounded-2xl border border-neutral-200/60 bg-white/90 p-4 shadow-sm dark:border-white/20 dark:bg-white/10">
                                    <Icon
                                        className={cn(
                                            "size-6 text-neutral-700 transition-colors dark:text-white/80",
                                            iconClassName
                                        )}
                                    />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-md text-neutral-900 dark:text-white">{title}</h3>
                                    <p className="text-neutral-600 text-xs leading-relaxed dark:text-white/70">
                                        {description}
                                    </p>
                                </div>
                            </div>

                            <div className="relative flex items-center justify-between">
                                <div className="flex items-center gap-2 font-medium text-neutral-500 text-xs dark:text-white/60">
                                    <span>Learn more</span>
                                    <ExpandingArrow className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                                </div>
                            </div>
                        </Link>
                    </NavigationMenuLink>
                ))}

                {/* Medium Cards */}
                {FEATURES.filter((f) => f.size === "medium").map(
                    ({ icon: Icon, title, description, href, iconClassName }) => (
                        <NavigationMenuLink asChild key={title}>
                            <Link
                                className={cn(
                                    "group relative isolate z-0 col-span-3 row-span-1 flex items-center gap-2 overflow-hidden rounded-xl border border-neutral-200/50 bg-white/80 px-4 py-2 transition-all duration-300 hover:shadow-neutral-200/30 hover:shadow-xs",
                                    "dark:border-white/10 dark:bg-neutral-900/80 dark:hover:shadow-neutral-900/30"
                                )}
                                href={href}
                            >
                                {/* Subtle Background Pattern */}
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <div className="absolute inset-0 [mask-image:radial-gradient(circle_at_center,black_10%,transparent_50%)]">
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neutral-100/20 to-transparent dark:via-neutral-800/20" />
                                    </div>
                                </div>

                                <div className="shrink-0 rounded-xl border border-neutral-200/60 bg-white/90 p-2 shadow-sm dark:border-white/20 dark:bg-white/10">
                                    <Icon
                                        className={cn(
                                            "size-6 text-neutral-600 transition-colors dark:text-white/60",
                                            iconClassName
                                        )}
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h4 className="truncate font-medium text-neutral-900 text-sm dark:text-white">
                                        {title}
                                    </h4>
                                    <p className="mt-1 line-clamp-2 whitespace-normal break-words text-neutral-500 text-xs dark:text-white/60">
                                        {description}
                                    </p>
                                </div>
                            </Link>
                        </NavigationMenuLink>
                    )
                )}

                {FEATURES.filter((f) => f.size === "small")
                    .slice(0, FIRST_ROW_CARDS_COUNT)
                    .map(({ icon: Icon, title, description, href, iconClassName }) => (
                        <NavigationMenuLink asChild key={title}>
                            <Link
                                className={cn(
                                    "group relative isolate z-0 col-span-2 row-span-1 flex items-center gap-2 overflow-hidden rounded-lg border border-neutral-200/50 bg-white/70 px-3 py-2 transition-all duration-300 hover:shadow-neutral-200/20 hover:shadow-xs",
                                    "dark:border-white/10 dark:bg-neutral-900/70 dark:hover:shadow-neutral-900/20"
                                )}
                                href={href}
                            >
                                {/* Dot Pattern Background */}
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <div className="absolute inset-0 [mask-image:radial-gradient(circle_at_center,black_5%,transparent_30%)]">
                                        <div
                                            className={`absolute inset-0 bg-[length:${DOT_PATTERN_SIZE}px_${DOT_PATTERN_SIZE}px] bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.1)_1px,transparent_0)] dark:bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)]`}
                                        />
                                    </div>
                                </div>

                                <div className="shrink-0 rounded-lg border border-neutral-200/60 bg-white/90 p-2 shadow-sm dark:border-white/20 dark:bg-white/10">
                                    <Icon
                                        className={cn(
                                            "size-5 text-neutral-600 transition-colors dark:text-white/60",
                                            iconClassName
                                        )}
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h4 className="truncate font-medium text-neutral-900 text-sm dark:text-white">
                                        {title}
                                    </h4>
                                    <p className="mt-0.5 line-clamp-2 whitespace-normal break-words text-neutral-500 text-xs dark:text-white/60">
                                        {description}
                                    </p>
                                </div>
                            </Link>
                        </NavigationMenuLink>
                    ))}

                {/* Additional Small Cards - Bottom Row */}
                {FEATURES.filter((f) => f.size === "small")
                    .slice(SECOND_ROW_START_INDEX)
                    .map(({ icon: Icon, title, description, href, iconClassName }) => (
                        <NavigationMenuLink asChild key={title}>
                            <Link
                                className={cn(
                                    "group relative isolate z-0 col-span-2 row-span-1 flex items-center gap-2 overflow-hidden rounded-lg border border-neutral-200/50 bg-white/70 px-3 py-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-md hover:shadow-neutral-200/20",
                                    "dark:border-white/10 dark:bg-neutral-900/70 dark:hover:shadow-neutral-900/20"
                                )}
                                href={href}
                            >
                                {/* Dot Pattern Background */}
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <div className="absolute inset-0 [mask-image:radial-gradient(circle_at_center,black_5%,transparent_30%)]">
                                        <div
                                            className={`absolute inset-0 bg-[length:${DOT_PATTERN_SIZE}px_${DOT_PATTERN_SIZE}px] bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.1)_1px,transparent_0)] dark:bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)]`}
                                        />
                                    </div>
                                </div>

                                <div className="shrink-0 rounded-lg border border-neutral-200/60 bg-white/90 p-2.5 shadow-sm dark:border-white/20 dark:bg-white/10">
                                    <Icon
                                        className={cn(
                                            "size-4 text-neutral-600 transition-colors dark:text-white/60",
                                            iconClassName
                                        )}
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h4 className="truncate font-medium text-neutral-900 text-sm dark:text-white">
                                        {title}
                                    </h4>
                                    <p className="mt-0.5 line-clamp-2 whitespace-normal break-words text-neutral-500 text-xs dark:text-white/60">
                                        {description}
                                    </p>
                                </div>
                            </Link>
                        </NavigationMenuLink>
                    ))}
            </div>
        </div>
    );
};

export default FeaturesContent;
