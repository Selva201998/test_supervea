"use client";

import type { Variants } from "motion/react";
import Link from "next/link";
import Container from "@/components/common/container";
import SectionBadge from "@/components/landing/blocks/section-badge";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { Button } from "@/components/ui/button";
import { TextEffect } from "@/components/ui/text-effect";
import { useLoginModal } from "@/context/login-modal-context";

type HeroSectionProps = {
    badgeTitle: string;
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
    const { openSignup } = useLoginModal();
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
                        <Container animation="fadeDown" className="flex flex-col items-center text-center" delay={0.3}>
                            <SectionBadge title={badgeTitle} />
                        </Container>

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
                                <Button asChild className="rounded-xl px-5 text-base" onClick={openSignup} size="lg">
                                    <Link href="#link">
                                        <span className="text-nowrap">Get Started</span>
                                    </Link>
                                </Button>
                            </div>
                            {/* <Button
                                asChild
                                className="h-10.5 rounded-xl px-5 transition-colors duration-300 ease-in-out hover:bg-muted-foreground/10"
                                key={2}
                                size="lg"
                                variant="ghost"
                            >
                                <Link href="#link">
                                    <span className="text-nowrap">Join the Waitlist</span>
                                </Link>
                            </Button> */}
                        </AnimatedGroup>
                    </div>
                </div>
            </div>
        </section>
    );
}
