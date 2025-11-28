"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ElementType } from "react";
import { useEffect, useState } from "react";
import { type ButtonVariant, buttonVariants } from "@/components/ui/button";
import { useLoginModal } from "@/context/login-modal-context";
import { cn } from "@/lib/utils";
import { AnimatedSizeContainer } from "../animated-size-container";
import { navItems } from "./header";

const HeaderMobile = () => {
    const [open, setOpen] = useState(false);
    const { openLogin } = useLoginModal();
    const { openSignup } = useLoginModal();
    // prevent body scroll when modal is open
    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [open]);
    return (
        <div className={cn("fixed top-0 right-0 z-40 flex items-center gap-4 p-2.5 lg:hidden")}>
            <div className="flex gap-2 max-[280px]:hidden">
                <AuthButton className="h-8 px-3" href={""} onClick={openLogin} variant="secondary">
                    Log in
                </AuthButton>

                <AuthButton className="h-8 px-3" href={""} onClick={openSignup} variant="default">
                    Sign Up
                </AuthButton>
            </div>
            <button
                className={cn(
                    "z-30 rounded-full p-2 transition-colors duration-200 hover:bg-neutral-200 focus:outline-none active:bg-neutral-300 dark:active:bg-white/30 dark:hover:bg-white/20",
                    open && "hover:bg-neutral-100 active:bg-neutral-200"
                )}
                onClick={() => setOpen(!open)}
                type="button"
            >
                {open ? (
                    <X className="h-5 w-5 text-neutral-600 dark:text-white/70" />
                ) : (
                    <Menu className="h-5 w-5 text-neutral-600 dark:text-white/70" />
                )}
            </button>
            <nav
                className={cn(
                    "fixed inset-0 z-20 hidden max-h-screen w-full overflow-y-auto bg-white px-5 py-16 lg:hidden dark:bg-black dark:text-white/70",
                    open && "block"
                )}
            >
                <ul className="grid divide-y divide-neutral-200 dark:divide-white/[0.15]">
                    {navItems.map(({ name, href, childItems }, idx) => (
                        <MobileNavItem
                            childItems={childItems}
                            href={href}
                            key={`${idx}-${name}`}
                            name={name}
                            setOpen={setOpen}
                        />
                    ))}

                    <li className="py-3 min-[281px]:hidden">
                        <Link className="flex w-full font-semibold capitalize" href={"/login"} onClick={openLogin}>
                            Log in
                        </Link>
                    </li>

                    <li className="py-3 min-[281px]:hidden">
                        <Link className="flex w-full font-semibold capitalize" href={"/register"} onClick={openSignup}>
                            Sign Up
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default HeaderMobile;

export type NavItemChild = {
    title: string;
    description?: string;
    href: string;
    icon?: ElementType;
    iconClassName?: string;
};

export type NavItemChildren = (NavItemChild | { label: string; items: NavItemChild[] })[];

const MobileNavItem = ({
    name,
    href,
    childItems,
    setOpen,
}: {
    name: string;
    href?: string;
    childItems?: NavItemChildren;
    setOpen: (open: boolean) => void;
}) => {
    const [expanded, setExpanded] = useState(false);

    if (childItems) {
        return (
            <li className="py-3">
                <AnimatedSizeContainer height>
                    <button
                        className="flex w-full justify-between"
                        onClick={() => setExpanded(!expanded)}
                        type="button"
                    >
                        <p className="font-semibold">{name}</p>
                        <ChevronDown
                            className={cn(
                                "h-5 w-5 text-neutral-500 transition-all dark:text-white/50",
                                expanded && "rotate-180"
                            )}
                        />
                    </button>
                    {expanded && (
                        <div className="grid grid-cols-1 gap-4 overflow-hidden py-4">
                            {childItems.map((item, idx) =>
                                "items" in item ? (
                                    <div className="grid grid-cols-1 gap-3" key={`${idx}-${item.label}`}>
                                        <span className="font-medium text-neutral-500 text-xs uppercase dark:text-white/50">
                                            {item.label}
                                        </span>
                                        {item.items.map((childItem, childIdx) => (
                                            <ChildItem
                                                item={childItem}
                                                key={`${childIdx}-${childItem.title}`}
                                                setOpen={setOpen}
                                                size="small"
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <ChildItem item={item} key={`${idx}-${item.title}`} setOpen={setOpen} />
                                )
                            )}
                        </div>
                    )}
                </AnimatedSizeContainer>
            </li>
        );
    }

    if (!href) {
        return null;
    }

    return (
        <li className="py-3">
            <Link className="flex w-full font-semibold capitalize" href={"/"} onClick={() => setOpen(false)}>
                {name}
            </Link>
        </li>
    );
};

const ChildItem = ({
    item: { title, description, href, icon: Icon },
    setOpen,
    size = "normal",
}: {
    item: NavItemChild;
    setOpen: (open: boolean) => void;
    size?: "normal" | "small";
}) => {
    return (
        <Link className="flex w-full items-center gap-3" href={href} onClick={() => setOpen(false)}>
            <div
                className={cn(
                    "flex size-10 items-center justify-center rounded-lg border border-neutral-200 bg-gradient-to-t from-neutral-100",
                    size === "small" && "size-8"
                )}
            >
                {Icon && <Icon className={cn("size-4 text-neutral-700 grayscale", size === "small" && "size-4")} />}
            </div>
            <div>
                <div className="flex items-center gap-2">
                    <h2 className="font-medium text-neutral-900 text-sm">{title}</h2>
                </div>
                {description && <p className="text-neutral-500 text-xs">{description}</p>}
            </div>
        </Link>
    );
};

export function AuthButton({ className, variant, ...rest }: ComponentProps<typeof Link> & { variant: ButtonVariant }) {
    return (
        <Link
            {...rest}
            className={cn(
                "flex h-8 w-fit items-center whitespace-nowrap rounded-lg border px-2 text-[0.8125rem]",
                buttonVariants({ variant }),
                className
            )}
        />
    );
}
