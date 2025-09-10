"use client";
import { Item, List, Content as NavigationMenuContent, Root, Trigger, Viewport } from "@radix-ui/react-navigation-menu";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type PropsWithChildren, type SVGProps, useEffect, useState } from "react";
import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import CompanyContent from "./content/company-content";
import CustomersContent from "./content/customers-content";
import FeaturesContent from "./content/features-content";
import PlatformContent from "./content/platform-content";

export const navItems = [
    { name: "Platform", content: PlatformContent, segments: ["/platform/features"] },
    { name: "Features", content: FeaturesContent, segments: ["/features/features"] },
    { name: "Customers", content: CustomersContent, segments: ["/customers/customers"] },
    { name: "Company", content: CompanyContent, segments: ["/company/company"] },
    { name: "Pricing", href: "/pricing", segments: ["/pricing"] },
];

const navItemClassName = cn(
    "group/item relative flex cursor-pointer items-center rounded-lg rounded-md px-4 py-2 font-medium text-neutral-700 text-sm transition-colors hover:text-neutral-900",
    "dark:text-white/90 dark:hover:text-white",
    "hover:bg-neutral-900/5 dark:hover:bg-white/10",
    "data-[active=true]:bg-neutral-900/5 dark:data-[active=true]:bg-white/10",

    // Hide active state when another item is hovered
    "group-has-[:hover]:data-[active=true]:[&:not(:hover)]:bg-transparent"
);

// Animation constants
const ANIMATION_DELAY_PER_ITEM = 100; // ms
const BUTTON_ANIMATION_DELAY_OFFSET = 200; // ms

export const Header = () => {
    const [menuState, setMenuState] = useState(false);
    const pathname = usePathname();

    // Prevent body scrolling when menu is open
    useEffect(() => {
        if (menuState) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }

        // Cleanup function to reset overflow when component unmounts
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [menuState]);

    return (
        <div className="sticky top-0 z-10">
            {menuState && (
                <div
                    aria-hidden="true"
                    className="fixed inset-0 z-10 bg-black/20 backdrop-blur-sm lg:hidden"
                    onClick={() => setMenuState(false)}
                />
            )}
            <header className="relative z-20 bg-background/95 before:absolute before:inset-0 before:z-[-1] before:backdrop-blur-md dark:bg-primary-background">
                <div className={cn("container transition-all duration-500 ease-out", menuState && "h-screen")}>
                    <nav className="" data-state={menuState ? "active" : "inactive"}>
                        <div className="transition-all duration-300">
                            <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
                                <div className="flex w-full justify-between lg:w-auto">
                                    <Link aria-label="home" className="flex items-center space-x-2" href="/">
                                        <h1 className="font-bold text-xl md:text-2xl">Supervea</h1>
                                    </Link>

                                    <Button
                                        aria-label={menuState === true ? "Close Menu" : "Open Menu"}
                                        className="relative z-20 block cursor-pointer p-2.5 lg:hidden"
                                        onClick={() => setMenuState(!menuState)}
                                        variant={"ghost"}
                                    >
                                        <Icons.Menu
                                            className={cn(
                                                "size-6 transition-all duration-300 ease-in-out",
                                                menuState
                                                    ? "rotate-90 scale-0 opacity-0"
                                                    : "rotate-0 scale-100 opacity-100"
                                            )}
                                        />
                                        <X
                                            className={cn(
                                                "absolute inset-0 m-auto size-6 transition-all duration-300 ease-in-out",
                                                menuState
                                                    ? "rotate-0 scale-100 opacity-100"
                                                    : "rotate-180 scale-0 opacity-0"
                                            )}
                                        />
                                    </Button>
                                </div>

                                <Root className="relative hidden lg:block" delayDuration={0}>
                                    <List className="group relative z-0 flex">
                                        {navItems.map(({ name, href, segments, content: Content }) => {
                                            const isActive = segments.some((segment) => pathname?.startsWith(segment));
                                            return (
                                                <Item key={name}>
                                                    <WithTrigger trigger={!!Content}>
                                                        {href !== undefined ? (
                                                            <Link
                                                                className={navItemClassName}
                                                                data-active={isActive}
                                                                href={href}
                                                                id={`nav-${href}`}
                                                            >
                                                                {name}
                                                            </Link>
                                                        ) : (
                                                            <button
                                                                className={navItemClassName}
                                                                data-active={isActive}
                                                                type="button"
                                                            >
                                                                {name}
                                                                <AnimatedChevron className="ml-1.5 size-2.5 text-neutral-700" />
                                                            </button>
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

                                    <div className="-translate-x-1/2 absolute top-full left-1/2 mt-3">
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
                                        menuState
                                            ? "block translate-y-0 scale-100 opacity-100"
                                            : "hidden translate-y-8 scale-95 opacity-0 lg:flex lg:translate-y-0 lg:scale-100 lg:opacity-100"
                                    )}
                                >
                                    {/* <div className="lg:hidden">
                                        <ul className="space-y-2 text-base">
                                            {menuItems.map((item, index) => (
                                                <li
                                                    className={cn(
                                                        "transition-all duration-500 ease-out",
                                                        menuState
                                                            ? "translate-x-0 opacity-100"
                                                            : "translate-x-8 opacity-0"
                                                    )}
                                                    key={`${item.name}-${index}`}
                                                    style={{
                                                        transitionDelay: menuState
                                                            ? `${index * ANIMATION_DELAY_PER_ITEM}ms`
                                                            : "0ms",
                                                    }}
                                                >
                                                    <Link
                                                        className="block rounded-md px-3 py-3 text-muted-foreground transition-all duration-300 ease-in-out hover:translate-x-1 hover:bg-secondary/80 hover:text-foreground hover:shadow-md"
                                                        href={item.href}
                                                        onClick={() => setMenuState(false)}
                                                    >
                                                        <span className="relative">
                                                            {item.name}
                                                            <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-300 ease-out group-hover:w-full" />
                                                        </span>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div> */}
                                    <div
                                        className={cn(
                                            "flex w-full flex-col space-y-3 transition-all duration-500 ease-out sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit"
                                        )}
                                        style={{
                                            transitionDelay: menuState
                                                ? `${navItems.length * ANIMATION_DELAY_PER_ITEM + BUTTON_ANIMATION_DELAY_OFFSET}ms`
                                                : "0ms",
                                        }}
                                    >
                                        <Button asChild size="sm" variant="outline">
                                            <Link href="#" onClick={() => setMenuState(false)}>
                                                <span>Login</span>
                                            </Link>
                                        </Button>
                                        <Button asChild size="sm">
                                            <Link href="#" onClick={() => setMenuState(false)}>
                                                <span>Sign Up</span>
                                            </Link>
                                        </Button>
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
                className="group-data-[state=open]/item:-scale-y-100 transition-transform duration-150 [transform-box:view-box] [transform-origin:center] [vector-effect:non-scaling-stroke]"
                d="M7.278 3.389 4.5 6.167 1.722 3.389"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
            />
        </svg>
    );
}
