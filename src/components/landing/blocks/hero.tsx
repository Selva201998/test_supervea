"use client";
import { ArrowRight } from "lucide-react";
import type { Variants } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { Button } from "@/components/ui/button";
import { TextEffect } from "@/components/ui/text-effect";
import TextTyping from "@/components/ui/text-typing";
import { useLoginModal } from "@/context/login-modal-context";

const SUPERVEA_ADVANTAGES = [
    "Unify your tools. Reclaim 3+ hours of your time.",
    "Work without switching tabs.",
    "Control your entire workflow from a single workspace.",
    "Sync every task, tool and team effortlessly.",
    "Get instant AI insights for faster, smarter decisions.",
];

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

export default function HeroSection() {
    const scrollToWaitlistAction = () => {
        document.getElementById("WaitlistSignup")?.scrollIntoView({
            behavior: "smooth",
        });
    };

    const { openSignup } = useLoginModal();
    return (
        <main className="mask-t-from-90% overflow-hidden">
            <div aria-hidden className="absolute inset-0 isolate hidden opacity-65 contain-strict lg:block">
                <div className="-translate-y-87.5 -rotate-45 absolute top-0 left-0 h-320 w-140 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
                <div className="-rotate-45 absolute top-0 left-0 h-320 w-60 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
                <div className="-translate-y-87.5 -rotate-45 absolute top-0 left-0 h-320 w-60 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
            </div>
            <MaxWidthWrapper className="border-r border-l py-6 lg:py-16">
                <section>
                    <div className="relative pt-20">
                        <div
                            aria-hidden
                            className="-z-10 absolute inset-0 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--color-background)_75%)]"
                        />

                        <div className="mx-auto max-w-7xl px-6">
                            <div className="text-center sm:mx-auto lg:mt-0 lg:mr-auto">
                                <AnimatedGroup variants={transitionVariants as Variants}>
                                    <Link
                                        className="group mx-auto flex w-fit items-center gap-4 rounded-full border bg-muted-foreground/5 p-1 pl-4 shadow-md shadow-zinc-950/5 transition-colors duration-300 hover:bg-background dark:border-t-white/5 dark:shadow-zinc-950 dark:hover:border-t-border"
                                        href="#link"
                                    >
                                        <span className="text-foreground text-sm">AI Virtual Executive Assistant</span>
                                        <span className="block h-4 w-0.5 border-l bg-white dark:border-background dark:bg-zinc-700" />

                                        <div className="size-6 overflow-hidden rounded-full bg-background duration-500 group-hover:bg-muted-foreground/10">
                                            <div className="-translate-x-1/2 flex w-12 duration-500 ease-in-out group-hover:translate-x-0">
                                                <span className="flex size-6">
                                                    <ArrowRight className="m-auto size-3" />
                                                </span>
                                                <span className="flex size-6">
                                                    <ArrowRight className="m-auto size-3" />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </AnimatedGroup>

                                <TextEffect
                                    as="p"
                                    className="mx-auto mt-8 max-w-3xl text-balance text-md text-muted-foreground lg:mt-16"
                                    delay={0.5}
                                    per="line"
                                    preset="fade-in-blur"
                                    speedSegment={0.3}
                                >
                                    Your AI executive assistant for task management, strategic planning, and intelligent
                                    coordination.
                                </TextEffect>

                                <TextEffect
                                    as="h1"
                                    className="mx-auto mt-4 max-w-4xl text-balance font-medium text-5xl max-md:font-semibold md:text-7xl xl:text-[4rem]"
                                    preset="fade-in-blur"
                                    speedSegment={0.3}
                                >
                                    Turn Complexity into Clarity.
                                </TextEffect>

                                <Container animation="blurIn" delay={1}>
                                    <TextTyping
                                        className="mt-4 font-sans font-stretch-semi-expanded text-muted-foreground"
                                        cursorCharacter="|"
                                        cursorClassName="text-gray-500"
                                        pauseDuration={1500}
                                        showCursor={true}
                                        text={SUPERVEA_ADVANTAGES}
                                        typingSpeed={50}
                                    />
                                </Container>

                                <AnimatedGroup
                                    className="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row"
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
                                        <Button
                                            asChild
                                            className="rounded-xl px-5 text-base"
                                            onClick={openSignup}
                                            size="lg"
                                        >
                                            <Link href="#link">
                                                <span className="text-nowrap">Get Started</span>
                                            </Link>
                                        </Button>
                                    </div>
                                    <Button
                                        asChild
                                        className="h-10.5 rounded-xl px-5 transition-colors duration-300 ease-in-out hover:bg-muted-foreground/10"
                                        key={2}
                                        onClick={scrollToWaitlistAction}
                                        size="lg"
                                        variant="ghost"
                                    >
                                        {/* <Link href="#link"> */}
                                        <span className="text-nowrap">Join the Waitlist</span>
                                        {/* </Link> */}
                                    </Button>
                                </AnimatedGroup>
                            </div>
                        </div>

                        <AnimatedGroup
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
                            <div className="mask-b-from-55% -mr-56 relative mt-8 overflow-hidden px-2 sm:mt-12 sm:mr-0 md:mt-20">
                                <div className="relative inset-shadow-2xs mx-auto max-w-6xl overflow-hidden rounded-2xl border bg-background p-4 shadow-lg shadow-zinc-950/15 ring-1 ring-background dark:inset-shadow-white/20">
                                    <Image
                                        alt="app screen"
                                        className="relative z-2 aspect-15/8 rounded-2xl border border-border/25 dark:hidden"
                                        height="1440"
                                        src="/assets/mail2-light.png"
                                        width="2700"
                                    />
                                </div>
                            </div>
                        </AnimatedGroup>
                    </div>
                </section>
            </MaxWidthWrapper>
        </main>
    );
}
