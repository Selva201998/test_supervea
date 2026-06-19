"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ElementType } from "react";
import { useEffect, useState } from "react";
import BrandLogo from "@/components/common/brand-logo";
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
        /* CHANGE: Add w-full, justify-between, and relative positioning */
        <div className="relative flex w-full items-center justify-between bg-background p-3 lg:hidden">
            {/* ADD: A placeholder or Logo on the left so buttons stay on the right */}
            <Link aria-label="home" href="/">
                <BrandLogo />
            </Link>

            <div className="flex items-center gap-2">
                {/* 1. Auth Buttons Container */}
                <div className="flex items-center gap-1.5">
                    <AuthButton
                        className="h-8 px-3 font-semibold text-[11px]"
                        disabled
                        href={""}
                        onClick={openLogin}
                        variant="secondary"
                    >
                        Log in
                    </AuthButton>

                    <AuthButton
                        className="h-8 px-3 font-semibold text-[11px]"
                        disabled
                        href={""}
                        onClick={openSignup}
                        variant="default"
                    >
                        Sign Up
                    </AuthButton>
                </div>

                {/* 2. Hamburger Button */}
                <button
                    className="rounded-md p-2 hover:bg-neutral-100 dark:hover:bg-white/10"
                    onClick={() => setOpen(!open)}
                    type="button"
                >
                    {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* 3. Mobile Navigation Overlay */}
            {open && (
                /* KEEP: This remains fixed so it covers the whole screen when opened */
                <nav className="fixed inset-0 z-50 bg-white p-5 pt-20 dark:bg-black">
                    <ul className="grid divide-y divide-neutral-200 dark:divide-white/[0.15]">
                        {navItems.map(({ name, href, childItems, disabled }, idx) => (
                            <MobileNavItem
                                childItems={childItems}
                                disabled={disabled}
                                href={href}
                                key={`${idx}-${name}`}
                                name={name}
                                setOpen={setOpen}
                            />
                        ))}
                    </ul>
                </nav>
            )}
        </div>
    );
};

export default HeaderMobile;

export interface NavItemChild {
    description?: string;
    href: string;
    icon?: ElementType;
    iconClassName?: string;
    title: string;
}

export type NavItemChildren = (NavItemChild | { label: string; items: NavItemChild[] })[];

const MobileNavItem = ({
    name,
    href,
    childItems,
    disabled,
    setOpen,
}: {
    name: string;
    href?: string;
    childItems?: NavItemChildren;
    disabled?: boolean;
    setOpen: (open: boolean) => void;
}) => {
    const [expanded, setExpanded] = useState(false);
    const accent = name === "Platform" ? "blue" : undefined;

    if (childItems) {
        if (disabled) {
            return (
                <li className="py-3">
                    <span className="flex w-full cursor-not-allowed justify-between font-semibold text-neutral-400">
                        {name}
                    </span>
                </li>
            );
        }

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
                                                accent={accent}
                                                item={childItem}
                                                key={`${childIdx}-${childItem.title}`}
                                                setOpen={setOpen}
                                                size="small"
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <ChildItem
                                        accent={accent}
                                        item={item}
                                        key={`${idx}-${item.title}`}
                                        setOpen={setOpen}
                                    />
                                )
                            )}
                        </div>
                    )}
                </AnimatedSizeContainer>
            </li>
        );
    }

    if (!href || disabled) {
        return (
            <li className="py-3">
                <span className="flex w-full cursor-not-allowed font-semibold text-neutral-400 capitalize">{name}</span>
            </li>
        );
    }

    return (
        <li className="py-3">
            <Link className="flex w-full font-semibold capitalize" href={href} onClick={() => setOpen(false)}>
                {name}
            </Link>
        </li>
    );
};

const ChildItem = ({
    item: { title, description, href, icon: Icon },
    setOpen,
    size = "normal",
    accent,
}: {
    item: NavItemChild;
    setOpen: (open: boolean) => void;
    size?: "normal" | "small";
    accent?: "blue";
}) => (
    <Link
        className={cn(
            "group/child -mx-2 flex w-full items-center gap-3 rounded-lg px-2 py-1.5 transition-colors",
            accent === "blue" && "active:bg-blue-100"
        )}
        href={href}
        onClick={() => setOpen(false)}
    >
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
                <h2
                    className={cn(
                        "font-medium text-neutral-900 text-sm transition-colors",
                        accent === "blue" && "group-active/child:text-blue-600"
                    )}
                >
                    {title}
                </h2>
            </div>
            {description && <p className="text-neutral-500 text-xs">{description}</p>}
        </div>
    </Link>
);

export function AuthButton({
    className,
    variant,
    disabled,
    onClick,
    ...rest
}: ComponentProps<typeof Link> & {
    variant: ButtonVariant;
    disabled?: boolean;
    onClick?: () => void;
}) {
    if (disabled) {
        return (
            <span
                className={cn(
                    "flex h-8 w-fit cursor-not-allowed items-center whitespace-nowrap rounded-lg border px-2 text-[0.8125rem] opacity-50",
                    buttonVariants({ variant }),
                    className
                )}
            >
                {rest.children}
            </span>
        );
    }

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
