"use client";
import type { LucideIcon } from "lucide-react";
import { AnimatedGroup } from "@/components/ui/animated-group";

interface BENEFIT {
    description: string;
    icon: string;
    title: string;
}

import {
    Activity,
    BarChart3,
    BellOff,
    Bot,
    Brain,
    BrainCircuit,
    Expand,
    Gauge,
    GitBranch,
    Globe,
    Layers,
    Lightbulb,
    ListChecks,
    MoveRight,
    MoveUpRight,
    Network,
    PiggyBank,
    ShieldCheck,
    Sparkles,
    Timer,
    TrendingUp,
    WalletMinimal,
    Workflow,
} from "lucide-react";
import type { Variants } from "motion/react";

export const ICON_MAP: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
    Layers,
    MoveRight,
    Timer,
    Brain,
    Workflow,
    TrendingUp,
    Globe,
    Lightbulb,
    MoveUpRight,
    Gauge,
    PiggyBank,
    ListChecks,
    BarChart3,
    BellOff,
    Sparkles,
    ShieldCheck,
    WalletMinimal,
    Network,
    Activity,
    Bot,
    Expand,
    GitBranch,
    BrainCircuit,
};

const transitionVariants = {
    container: {
        visible: {
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.75,
            },
        },
    },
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

// outline-1 outline-offset-5 outline-border
const gridItemClass =
    "bg-gradient-to-b from-muted/50 to-background p-12 space-y-2 rounded-md shadow-sm border transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:scale-[1.02]";

function getIconComponent(iconName: string): LucideIcon | null {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-assignment
    const IconComponent = ICON_MAP[iconName] as LucideIcon | undefined;
    return IconComponent ?? null;
}

export default function KeyBenifits({ BENEFITS = [] }: { BENEFITS?: BENEFIT[] }) {
    return (
        <section className="border-t border-b">
            <div className="relative">
                <div
                    aria-hidden
                    className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--color-background)_75%)]"
                />

                <div className="mx-auto max-w-7xl px-6">
                    <div className="border-r border-l py-8 sm:mx-auto lg:mt-0 lg:mr-auto">
                        <div className="relative mx-auto mb-10 w-full max-w-2xl text-center">
                            <h2 className="text-balance font-medium text-4xl text-foreground lg:text-5xl">
                                Your Supervea Advantage
                            </h2>
                            <p className="mt-2 text-muted-foreground">
                                Intelligent workflow improvements that reduce operational friction and improve execution
                                across your tools, teams, and systems.
                            </p>
                        </div>

                        <div className="relative mx-auto grid max-w-4xl grid-cols-1 gap-5 lg:grid-cols-3">
                            {BENEFITS.map((benefit) => {
                                const IconComponent = getIconComponent(benefit.icon);
                                return (
                                    <AnimatedGroup
                                        as="div"
                                        className={gridItemClass}
                                        key={benefit.title}
                                        variants={transitionVariants as Variants}
                                    >
                                        <div className="flex items-center gap-2">
                                            {IconComponent && <IconComponent className="size-4 text-foreground" />}
                                            <h3 className="font-medium text-foreground text-sm">{benefit.title}</h3>
                                        </div>
                                        <p className="text-muted-foreground text-sm">{benefit.description}</p>
                                    </AnimatedGroup>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/*

<div className="relative mx-auto w-full max-w-2xl space-y-6 text-center md:space-y-12">
                    <h2 className="text-balance font-medium text-4xl text-foreground lg:text-5xl">
                        Your Supervea Advantage
                    </h2>
                    <p className="text-muted-foreground">
                        Practical improvements that save time, reduce stress, and boost operational efficiency.
                    </p>
                </div>

                <div className="relative mx-auto grid max-w-4xl grid-cols-1 gap-5 lg:grid-cols-3">
                    {BENEFITS.map((benefit) => {
                        const IconComponent = getIconComponent(benefit.icon);
                        return (
                            <AnimatedGroup
                                as="div"
                                className={gridItemClass}
                                key={benefit.title}
                                variants={transitionVariants as Variants}
                            >
                                <div className="flex items-center gap-2">
                                    {IconComponent && <IconComponent className="size-4 text-foreground" />}
                                    <h3 className="font-medium text-foreground text-sm">{benefit.title}</h3>
                                </div>
                                <p className="text-muted-foreground text-sm">{benefit.description}</p>
                            </AnimatedGroup>
                        );
                    })}
                </div>

*/
