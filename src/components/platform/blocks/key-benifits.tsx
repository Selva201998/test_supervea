"use client";
import type { LucideIcon } from "lucide-react";
import { AnimatedGroup } from "@/components/ui/animated-group";

type BENEFIT = {
    icon: string;
    title: string;
    description: string;
};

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

const gridItemClass =
    "border-b border-r border-border p-12 space-y-2 \
   transition-all duration-300 \
   hover:bg-accent hover:shadow-md hover:-translate-y-1 hover:scale-[1.02] \
   [&:nth-child(3n)]:lg:border-r-0 \
   [&:nth-child(n+4)]:lg:border-b-0 \
   [&:last-child]:border-b-0";

function getIconComponent(iconName: string): LucideIcon | null {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-assignment
    const IconComponent = ICON_MAP[iconName] as LucideIcon | undefined;
    return IconComponent ?? null;
}

export default function KeyBenifits({ BENEFITS = [] }: { BENEFITS?: BENEFIT[] }) {
    return (
        <section className="border-t py-12 md:py-20">
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
                <div className="relative mx-auto w-full max-w-2xl space-y-6 text-center md:space-y-12">
                    <h2 className="text-balance font-medium text-4xl text-foreground lg:text-5xl">
                        Your Supervea Advantage
                    </h2>
                    <p className="text-muted-foreground">
                        Practical improvements that save time, reduce stress, and boost operational efficiency.
                    </p>
                </div>

                <div className="relative mx-auto grid max-w-4xl grid-cols-1 border border-border lg:grid-cols-3">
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
        </section>
    );
}
