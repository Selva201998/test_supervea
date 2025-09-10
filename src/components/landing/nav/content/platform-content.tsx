import { Link as NavigationMenuLink } from "@radix-ui/react-navigation-menu";
import Link from "next/link";
import { Briefcase } from "@/components/icons/briefcase";
import { Calendar } from "@/components/icons/calender";
import { Clock } from "@/components/icons/clock";
import { InboxStack } from "@/components/icons/inbox-stack";
import { PlatformIcon } from "@/components/icons/platform";
import { Grid } from "@/components/ui/grid";
import { cn } from "@/lib/utils";
import { ContentLinkCard, contentHeadingClassName } from "./shared";

export const ITEMS = [
    {
        icon: Calendar,
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        title: "For Executive Assistants",
        description: "Streamline everything with a single platform.",
        href: "",
    },
    {
        icon: Briefcase,
        iconClassName:
            "py-0.5 [&_.snake]:transition-colors group-hover:[&_.snake1]:text-[#3776ab] group-hover:[&_.snake2]:text-[#ffd343]",
        title: "For Fractional Executives",
        description: "Drive strategy and results without the full-time overhead.",
        href: "",
    },
    {
        icon: Clock,
        iconClassName:
            "py-[3px] grayscale brightness-150 transition-[filter] group-hover:grayscale-0 group-hover:brightness-100",
        title: "For Busy Professionals",
        description: "Save time, stay organized, and focus on what matters most.",
        href: "",
    },
    {
        icon: InboxStack,
        iconClassName:
            "py-[3px] grayscale brightness-150 transition-[filter] group-hover:grayscale-0 group-hover:brightness-100",
        title: "For Consultants",
        description: "Deliver insights faster and collaborate seamlessly with clients.",
        href: "",
    },
];

const MAGIC_NUMBER = -14;

const PlatformContent = () => {
    return (
        <div className="grid w-[700px] grid-cols-3 divide-x divide-neutral-200 dark:divide-white/20">
            <div className="flex h-full flex-col p-4">
                <p className={cn(contentHeadingClassName, "mb-4 ml-2")}>For Everyone</p>
                <div className="grid grow grid-cols-1 gap-4">
                    <NavigationMenuLink asChild key={"platform"}>
                        <Link
                            className={cn(
                                "group relative isolate z-0 flex flex-col justify-between overflow-hidden rounded-xl border border-neutral-100 bg-neutral-50 px-5 py-4 transition-colors duration-75",
                                "dark:border-white/20 dark:bg-neutral-900"
                            )}
                            href={"/"}
                            key={"platform"}
                        >
                            <div className="absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                                <div className="-inset-[25%] -skew-y-12 absolute [mask-image:linear-gradient(225deg,black,transparent_50%)]">
                                    <Grid
                                        cellSize={46}
                                        className="translate-y-2 text-[#ad1f3288] transition-transform duration-150 ease-out group-hover:translate-y-0"
                                        patternOffset={[0, MAGIC_NUMBER]}
                                    />
                                </div>
                                <div
                                    className={cn(
                                        "-inset-[10%] absolute opacity-10 blur-[50px] dark:brightness-150",
                                        "bg-[conic-gradient(#F35066_0deg,#F35066_117deg,#9071F9_180deg,#5182FC_240deg,#F35066_360deg)]"
                                    )}
                                />
                            </div>
                            <PlatformIcon className="relative size-5 text-neutral-700 dark:text-white/60" />
                            <div className="relative">
                                <span className="font-medium text-neutral-900 text-sm dark:text-white">Platform</span>
                                <p className="mt-2 text-neutral-500 text-xs dark:text-white/60">
                                    Everything you need to work smarter, faster, and more efficiently — all in one
                                    place.
                                </p>
                            </div>
                        </Link>
                    </NavigationMenuLink>
                </div>
            </div>
            <div className="col-span-2 px-6 py-4">
                <p className={cn(contentHeadingClassName, "mb-2")}>By Team Size</p>
                <div className="flex flex-col gap-0.5">
                    {ITEMS.map(({ icon: Icon, iconClassName, title, description }) => (
                        <ContentLinkCard
                            className="-mx-2"
                            description={description}
                            href={"/"}
                            icon={
                                <div className="shrink-0 rounded-[10px] border border-neutral-200 bg-white/50 p-1 dark:border-white/20 dark:bg-white/10">
                                    <Icon
                                        className={cn(
                                            "size-5 text-neutral-600 transition-colors dark:text-white/60",
                                            iconClassName
                                        )}
                                    />
                                </div>
                            }
                            key={title}
                            showArrow
                            title={title}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlatformContent;
