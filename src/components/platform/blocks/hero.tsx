"use client";

import { ArrowRight } from "lucide-react";
import type { Variants } from "motion/react";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { Button } from "@/components/ui/button";
import { TextEffect } from "@/components/ui/text-effect";
import { useLoginModal } from "@/context/login-modal-context";

interface HeroSectionProps {
    badgeTitle: string;
    description?: string;
    subtitle?: string;
    title?: string;
}

const transitionVariants = {
    item: {
        hidden: { opacity: 0, filter: "blur(12px)", y: 12 },
        visible: {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: { type: "spring", bounce: 0.3, duration: 1.5 },
        },
    },
};

export default function HeroSection({ badgeTitle, title, subtitle, description }: HeroSectionProps) {
    const { openSignup } = useLoginModal();

    return (
        <MaxWidthWrapper className="border-r border-l pt-4 pb-8 lg:pt-2 lg:pb-20">
            <section className="flex flex-col items-center text-center">
                {/* BADGE — exact same as landing */}
                <AnimatedGroup className="flex w-full justify-center" variants={transitionVariants as Variants}>
                    <div className="group mx-auto mb-6 flex w-fit items-center rounded-full border border-black/5 bg-transparent p-1 pr-1 pl-4 transition-all hover:bg-black/[0.02]">
                        <span className="font-mono text-xs tracking-tight md:text-sm">{badgeTitle}</span>
                        <div className="h-3 w-[1px] bg-black/10" />
                        <div className="ml-2 flex size-6 items-center justify-center rounded-full bg-black/5 transition-all duration-300 group-hover:bg-black group-hover:text-white">
                            <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </div>
                    </div>
                </AnimatedGroup>

                {/* HEADLINE — exact same as landing */}
                <TextEffect
                    as="h1"
                    className="mx-auto max-w-5xl text-balance font-bold text-6xl text-foreground leading-[0.9] tracking-tighter md:text-8xl lg:text-[7rem]"
                    preset="fade-in-blur"
                    speedSegment={0.3}
                >
                    {String(title)}
                </TextEffect>

                {/* SUBTITLE + DESCRIPTION — exact same as landing */}
                <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center gap-4">
                    <p className="font-mono text-muted-foreground/80 text-xs uppercase tracking-[0.2em] md:text-sm">
                        {subtitle}
                    </p>
                    <p className="max-w-2xl font-mono text-muted-foreground/80 text-sm leading-relaxed tracking-tight antialiased sm:text-base">
                        {description}
                    </p>
                </div>

                {/* BUTTONS — exact same as landing */}
                <AnimatedGroup
                    className="mt-12 flex flex-row items-center justify-center gap-6"
                    variants={
                        {
                            container: {
                                visible: {
                                    transition: { staggerChildren: 0.05, delayChildren: 0.75 },
                                },
                            },
                            ...transitionVariants,
                        } as Variants
                    }
                >
                    <div className="group relative w-fit rounded-full bg-gradient-to-b from-neutral-400/30 to-neutral-700/10 p-[1px] shadow-sm transition-shadow hover:shadow-[0_0_20px_-4px_rgba(0,0,0,0.35)]">
                        <Button
                            className="relative h-10 rounded-full bg-neutral-950 px-7 font-medium text-[13px] text-white tracking-tight ring-1 ring-white/10 ring-inset transition-colors hover:bg-neutral-800 hover:text-white"
                            disabled
                            onClick={openSignup}
                            size="lg"
                        >
                            Get Started
                        </Button>
                    </div>
                </AnimatedGroup>
            </section>
        </MaxWidthWrapper>
    );
}
