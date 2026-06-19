"use client";
import { ArrowRight } from "lucide-react";
import type { Variants } from "motion/react";
import Link from "next/link";
import AppShowcase from "@/components/Animation/page";
import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { Button } from "@/components/ui/button";
import { TextEffect } from "@/components/ui/text-effect";
import TextTyping from "@/components/ui/text-typing";
import { useLoginModal } from "@/context/login-modal-context";

const SUPERVEA_ADVANTAGES = [
    "Turn plain language into intelligent workflows.",
    "Unify execution across your tools, teams, and AI systems.",
    "Automate operations with built-in governance.",
    "Run intelligent workflows in one coordinated runtime.",
    "Continuously optimise performance and reduce operational drag.",
];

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

export default function HeroSection() {
    const scrollToWaitlistAction = () => {
        document.getElementById("WaitlistSignup")?.scrollIntoView({ behavior: "smooth" });
    };

    const { openSignup } = useLoginModal();

    return (
        // <main className="overflow-hidden relative pt-12 md:pt-20">
        <MaxWidthWrapper className="border-r border-l pt-4 pb-8 lg:pt-2 lg:pb-20">
            <section className="flex flex-col items-center text-center">
                {/* 1. THE BADGE - Clean, No Focus, Dot-to-Arrow Style */}

                <Link
                    className="group relative mx-auto mb-10 flex h-full w-1xl max-w-6xl items-center justify-center gap-4 rounded-[30px] border border-border bg-gradient-to-b from-muted/50 to-background px-4 py-2 font-mono text-card-foreground shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl sm:gap-2"
                    href="/gateway"
                >
                    <div className="shrink-0 rounded-full bg-[#0A0A0A] px-2 py-0 text-sm text-white tracking-wide shadow-lg">
                        NEW
                    </div>

                    <div className="">
                        <div className="text-left text-sm sm:text-base">
                            Supervea Gateway: Reduce AI/Workflow costs by up to 65% with ~25ms latency
                        </div>
                    </div>
                </Link>

                <AnimatedGroup className="flex w-full justify-center" variants={transitionVariants as Variants}>
                    <Link
                        className="group mx-auto mb-6 flex w-fit items-center rounded-full border border-black/5 bg-transparent p-1 pr-1 pl-4 transition-all hover:bg-black/[0.02]"
                        href="/workflows"
                    >
                        <span className="font-mono text-xs tracking-tight md:text-sm">
                            AI Workflow Intelligence Platform
                        </span>

                        {/* Minimal vertical separator */}
                        <div className="h-3 w-[1px] bg-black/10" />

                        {/* Simplified Icon: Minimalist circle with Arrow */}
                        <div className="ml-2 flex size-6 items-center justify-center rounded-full bg-black/5 transition-all duration-300 group-hover:bg-black group-hover:text-white">
                            <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </div>
                    </Link>
                </AnimatedGroup>

                {/* 2. HEADLINE */}
                <TextEffect
                    as="h1"
                    className="mx-auto max-w-5xl text-balance font-bold text-6xl text-foreground leading-[0.9] tracking-tighter md:text-8xl lg:text-[7rem]"
                    preset="fade-in-blur"
                    speedSegment={0.3}
                >
                    Turn Complexity Into Intelligent Execution
                </TextEffect>

                <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center gap-4">
                    <p className="font-mono text-muted-foreground/80 text-xs uppercase tracking-[0.2em] md:text-sm">
                        AI-Native Workflow Intelligence Platform
                    </p>

                    <p className="max-w-2xl font-mono text-muted-foreground/80 text-sm leading-relaxed tracking-tight antialiased sm:text-base">
                        Streamline workflows, automate operations, and coordinate intelligent execution across your
                        tools, teams, and AI systems.
                    </p>
                </div>

                <Container animation="blurIn" delay={1}>
                    <TextTyping
                        className="mt-6 min-h-[28px] font-mono text-muted-foreground/80 text-sm tracking-tight antialiased sm:text-base"
                        cursorCharacter="|"
                        cursorClassName="ml-0.5 inline-block text-primary animate-pulse"
                        pauseDuration={1500}
                        showCursor={true}
                        text={SUPERVEA_ADVANTAGES}
                        typingSpeed={50}
                    />
                </Container>

                {/* 5. BUTTONS (Restored with your original animation logic but fixed alignment) */}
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
                            Get Started Free
                        </Button>
                    </div>

                    <Button
                        className="h-12 rounded-xl px-8 font-medium text-base transition-colors hover:bg-muted-foreground/10"
                        onClick={scrollToWaitlistAction}
                        size="lg"
                        variant="ghost"
                    >
                        Join Waitlist
                    </Button>
                </AnimatedGroup>

                {/* <div className="mt-20 w-full border-t border-black/5 pt-20">
            <AppShowcase />
          </div> */}
                <AppShowcase />
            </section>
        </MaxWidthWrapper>
        // </main>
    );
}
