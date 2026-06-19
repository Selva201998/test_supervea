"use client";
import { Item, List, Content as NavigationMenuContent, Root, Trigger, Viewport } from "@radix-ui/react-navigation-menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { PropsWithChildren, SVGProps } from "react";
import BrandLogo from "@/components/common/brand-logo";
import { Button } from "@/components/ui/button";
import { useLoginModal } from "@/context/login-modal-context";
import { useScroll } from "@/hooks/use-scroll";
import { COMPANY_LIST, FEATURES_LIST, PLATFORM_LIST, SOLUTIONS_LIST } from "@/lib/nav-content";
import { cn } from "@/lib/utils";
import CompanyContent from "./content/company-content";
import SolutionsContent from "./content/customers-content";
import FeaturesContent from "./content/features-content";
import PlatformContent from "./content/platform-content";

export const navItems = [
    {
        name: "Platform",
        content: PlatformContent,
        segments: ["/platform/features"],
        childItems: PLATFORM_LIST,
    },
    {
        name: "Features",
        content: FeaturesContent,
        segments: ["/features/features"],
        childItems: FEATURES_LIST,
    },
    {
        name: "Solutions",
        content: SolutionsContent,
        segments: ["/solutions"],
        childItems: SOLUTIONS_LIST,
        disabled: true,
    },
    {
        name: "Company",
        content: CompanyContent,
        segments: ["/company/company"],
        childItems: COMPANY_LIST,
    },
    { name: "Pricing", href: "/pricing", segments: ["/pricing"], disabled: true },
];

const navItemClassName = cn(
    "group/item relative flex cursor-pointer items-center rounded-lg rounded-md px-4 py-2 font-medium text-neutral-700 text-sm transition-colors hover:text-neutral-900",
    "dark:text-white/90 dark:hover:text-white",
    "hover:bg-neutral-900/5 dark:hover:bg-white/10",
    "data-[active=true]:bg-neutral-900/5 dark:data-[active=true]:bg-white/10",

    // Hide active state when another item is hovered
    "group-has-[:hover]:data-[active=true]:[&:not(:hover)]:bg-transparent"
);

const navItemDisabledClassName = cn(
    "group/item relative flex items-center rounded-lg rounded-md px-4 py-2 font-medium text-sm",
    "cursor-not-allowed select-none",
    "text-neutral-400 dark:text-white/30"
);

const HEADER_HEIGHT = 40;

export const Header = () => {
    const pathname = usePathname();
    const scrolled = useScroll(HEADER_HEIGHT);
    const { openLogin } = useLoginModal();
    const { openSignup } = useLoginModal();
    const authDisabled = true;

    return (
        <div className="sticky top-0 z-10">
            <header
                className={cn(
                    "relative z-20 bg-background/95 before:absolute before:inset-0 before:z-[-1] before:backdrop-blur-md dark:bg-primary-background",
                    scrolled && "border-border border-b backdrop-blur-lg"
                )}
            >
                <div className={cn("container transition-all duration-500 ease-out")}>
                    <nav className="" data-state={"active"}>
                        <div className="transition-all duration-300">
                            <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
                                <div className="flex w-full justify-between lg:w-auto">
                                    <Link aria-label="home" className="flex items-center space-x-2" href="/">
                                        <BrandLogo />
                                    </Link>
                                </div>

                                <Root className="relative hidden lg:block" delayDuration={0}>
                                    <List className="group relative z-0 flex">
                                        {navItems.map(({ name, href, segments, content: Content, disabled }) => {
                                            const isActive = segments.some((segment) => pathname?.startsWith(segment));

                                            // Disabled item — render a plain span, no interaction
                                            if (disabled) {
                                                return (
                                                    <Item key={name}>
                                                        <span
                                                            aria-disabled="true"
                                                            className={navItemDisabledClassName}
                                                            title="Coming soon"
                                                        >
                                                            {name}
                                                            {Content && (
                                                                <AnimatedChevron className="ml-1.5 size-2.5 text-neutral-400 dark:text-white/30" />
                                                            )}
                                                        </span>
                                                    </Item>
                                                );
                                            }

                                            return (
                                                <Item key={name}>
                                                    <WithTrigger trigger={!!Content}>
                                                        {href === undefined ? (
                                                            <button
                                                                className={navItemClassName}
                                                                data-active={isActive}
                                                                type="button"
                                                            >
                                                                {name}
                                                                <AnimatedChevron className="ml-1.5 size-2.5 text-neutral-700" />
                                                            </button>
                                                        ) : (
                                                            <Link
                                                                className={navItemClassName}
                                                                data-active={isActive}
                                                                href={href}
                                                                id={`nav-${href}`}
                                                            >
                                                                {name}
                                                            </Link>
                                                        )}
                                                    </WithTrigger>

                                                    {Content && (
                                                        <NavigationMenuContent className="absolute top-0 left-0 data-[motion=from-end]:animate-enter-from-right data-[motion=from-start]:animate-enter-from-left data-[motion=to-end]:animate-exit-to-right data-[motion=to-start]:animate-exit-to-left">
                                                            <Content />
                                                        </NavigationMenuContent>
                                                    )}
                                                </Item>
                                            );
                                        })}
                                    </List>

                                    <div className="absolute top-full left-1/2 mt-3 -translate-x-1/2">
                                        <Viewport
                                            className={cn(
                                                "relative flex origin-[top_center] justify-start overflow-hidden rounded-[20px] border border-neutral-200 bg-white shadow-md dark:border-white/[0.15] dark:bg-black",
                                                "data-[state=closed]:animate-scale-out-content data-[state=open]:animate-scale-in-content",
                                                "h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] transition-[width,height]"
                                            )}
                                        />
                                    </div>
                                </Root>

                                <div
                                    className={cn(
                                        "mb-6 w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border bg-background p-6 shadow-2xl shadow-zinc-300/20 transition-all duration-500 ease-out md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent",
                                        "hidden translate-y-8 scale-95 opacity-0 lg:flex lg:translate-y-0 lg:scale-100 lg:opacity-100"
                                    )}
                                >
                                    <div
                                        className={cn(
                                            "flex w-full flex-col space-y-3 transition-all duration-500 ease-out sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit"
                                        )}
                                    >
                                        {authDisabled ? (
                                            <>
                                                <span
                                                    aria-disabled="true"
                                                    className={navItemDisabledClassName}
                                                    title="Coming soon"
                                                >
                                                    Login
                                                </span>
                                                <span
                                                    aria-disabled="true"
                                                    className={navItemDisabledClassName}
                                                    title="Coming soon"
                                                >
                                                    Sign Up
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <Button asChild onClick={openLogin} size="sm" variant="outline">
                                                    <Link href="#">
                                                        <span>Login</span>
                                                    </Link>
                                                </Button>
                                                <Button asChild onClick={openSignup} size="sm">
                                                    <Link href="#">
                                                        <span>Sign Up</span>
                                                    </Link>
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </nav>
                </div>
            </header>
        </div>
    );
};

function WithTrigger({ trigger, children }: PropsWithChildren<{ trigger: boolean }>) {
    return trigger ? <Trigger asChild>{children}</Trigger> : children;
}

function AnimatedChevron(props: SVGProps<SVGSVGElement>) {
    return (
        <svg fill="none" height="9" viewBox="0 0 9 9" width="9" xmlns="http://www.w3.org/2000/svg" {...props}>
            <title>Animated Chevron</title>
            <path
                className="transition-transform duration-150 [transform-box:view-box] [transform-origin:center] [vector-effect:non-scaling-stroke] group-data-[state=open]/item:-scale-y-100"
                d="M7.278 3.389 4.5 6.167 1.722 3.389"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
            />
        </svg>
    );
}
