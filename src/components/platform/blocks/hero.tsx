"use client";

import type { Variants } from "motion/react";
import Link from "next/link";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { Button } from "@/components/ui/button";
import { TextEffect } from "@/components/ui/text-effect";

type HeroSectionProps = {
    badgeTitle?: string;
    title?: string;
    subtitle?: string;
    description?: string;
    bgColor?: string;
};

const transitionVariants = {
    item: {
        hidden: {
            opacity: 0,
            filter: "blur(12px)",
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: {
                type: "spring",
                bounce: 0.3,
                duration: 1.5,
            },
        },
    },
};

export default function HeroSection({ badgeTitle, title, subtitle, description, bgColor }: HeroSectionProps) {
    return (
        <section className="border-b">
            <div className="relative pt-20">
                <div
                    aria-hidden
                    className="-z-10 absolute inset-0 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--color-background)_75%)]"
                />

                <div className="mx-auto max-w-7xl px-6">
                    <div
                        className="border-r border-l pb-4 text-center sm:mx-auto lg:mt-0 lg:mr-auto"
                        style={{
                            background: `linear-gradient(transparent, ${bgColor})`,
                        }}
                    >
                        <AnimatedGroup variants={transitionVariants as Variants}>
                            <div className="relative mx-auto flex w-fit items-center gap-2 overflow-hidden rounded-full border border-neutral-200 px-3 py-1.5 font-medium text-neutral-600 text-xs leading-tight">
                                <div
                                    className="flex size-4 items-center justify-center rounded bg-orange-400"
                                    style={{
                                        borderRadius: "50%",
                                        backgroundColor: "#252525",
                                    }}
                                >
                                    <svg
                                        height="123"
                                        version="1.1"
                                        viewBox="0 0 123 123"
                                        width="123"
                                        xmlns="http://www.w3.org/2000/svg"
                                        xmlnsXlink="http://www.w3.org/1999/xlink"
                                    >
                                        <title>Supervea Logo</title>
                                        <image
                                            height="123"
                                            width="123"
                                            xlinkHref="data:image/png;base64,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"
                                        />
                                    </svg>
                                </div>
                                {badgeTitle}
                            </div>
                        </AnimatedGroup>

                        <TextEffect
                            as="h1"
                            className="mx-auto mt-8 max-w-4xl text-balance font-medium text-4xl max-md:font-semibold md:text-5xl lg:mt-16 xl:text-[4rem]"
                            preset="fade-in-blur"
                            speedSegment={0.3}
                        >
                            {String(title)}
                        </TextEffect>
                        <TextEffect
                            as="p"
                            className="mx-auto mt-8 max-w-4xl text-balance font-small md:text-lg lg:mt-8 xl:text-xl"
                            preset="fade-in-blur"
                            speedSegment={0.3}
                        >
                            {String(subtitle)}
                        </TextEffect>
                        <TextEffect
                            as="p"
                            className="mx-auto mt-8 max-w-5xl text-balance p-4 text-md text-muted-foreground"
                            delay={0.5}
                            per="line"
                            preset="fade-in-blur"
                            speedSegment={0.3}
                        >
                            {String(description)}
                        </TextEffect>

                        <AnimatedGroup
                            className="mt-12 mb-8 flex flex-col items-center justify-center gap-2 md:flex-row"
                            variants={
                                {
                                    container: {
                                        visible: {
                                            transition: {
                                                staggerChildren: 0.05,
                                                delayChildren: 0.75,
                                            },
                                        },
                                    },
                                    ...transitionVariants,
                                } as Variants
                            }
                        >
                            <div
                                className="rounded-[calc(var(--radius-xl)+0.125rem)] border bg-foreground/10 p-0.5"
                                key={1}
                            >
                                <Button asChild className="rounded-xl px-5 text-base" size="lg">
                                    <Link href="#link">
                                        <span className="text-nowrap">Get Started</span>
                                    </Link>
                                </Button>
                            </div>
                            <Button
                                asChild
                                className="h-10.5 rounded-xl px-5 transition-colors duration-300 ease-in-out hover:bg-muted-foreground/10"
                                key={2}
                                size="lg"
                                variant="ghost"
                            >
                                <Link href="#link">
                                    <span className="text-nowrap">Join the Waitlist</span>
                                </Link>
                            </Button>
                        </AnimatedGroup>
                    </div>
                </div>
            </div>
        </section>
    );
}
