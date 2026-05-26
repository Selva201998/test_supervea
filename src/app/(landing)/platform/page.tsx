"use client";

import type { Variants } from "motion/react";
import Link from "next/link";
import IntegrationIllustration2 from "@/components/platform/assets/integration-illustration2";
import IntegrationIllustration4 from "@/components/platform/assets/integration-illustration4";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

type Persona = {
    title: string;
    tagline: string;
    description: string;
    href: string;
    illustration?: React.ReactNode;
};

const FEATURED_PERSONAS: Persona[] = [
    {
        title: "Executive Assistants",
        tagline: "Simplify how you handle schedules, messages, and tasks.",
        description:
            "Eliminate administrative blockers, handling repeat duties via AI so you can spend time on important work, like building relationships and making key decisions.",
        href: "/executive-assistants",
        illustration: <IntegrationIllustration4 />,
    },
    {
        title: "Professionals",
        tagline: "Save time, stay organized, and focus on what matters most.",
        description:
            "Keep yourself organised and in control. Save time on repetitive tasks, expedite decision making and reduce your workload.",
        href: "/professionals",
        illustration: <IntegrationIllustration2 />,
    },
];

const COMPACT_PERSONAS: Persona[] = [
    {
        title: "Fractional Executives and Entrepreneurs",
        tagline: "Drive strategy and results without the full-time overhead.",
        description:
            "Stay stress-free. Let AI take care of tasks like analysis, planning and approvals for all your engagements. No more getting stuck or missing opportunities, just get more done.",
        href: "/entrepreneurs",
    },
    {
        title: "Consultants",
        tagline: "Deliver insights faster and collaborate seamlessly with clients.",
        description:
            "Save time and effort automating mundane tasks like client coordination, meeting prep, and report drafting. Concentrate on solving problems, delivering insights, and building client trust.",
        href: "/consultants",
    },
];

export default function PlatformPage() {
    return (
        <main>
            <section className="relative overflow-hidden border-b">
                <div
                    aria-hidden
                    className="absolute inset-0 [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--color-background)_75%)]"
                />
                <div
                    aria-hidden
                    className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,var(--color-foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-foreground)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]"
                />
                <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
                    <AnimatedGroup variants={transitionVariants as Variants}>
                        <p className="mb-4 font-mono text-muted-foreground text-xs uppercase tracking-[0.2em]">
                            The Platform
                        </p>
                        <h1 className="max-w-3xl text-balance font-semibold text-3xl text-foreground tracking-tight md:text-5xl">
                            <span className="font-medium text-muted-foreground">Work Smarter, Not Harder —</span> With
                            Agentic AI By Your Side
                        </h1>
                        <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
                            Supervea is your intelligent partner that automates scheduling, coordination, and admin
                            work — helping you focus on what truly moves the needle.
                        </p>
                    </AnimatedGroup>
                </div>
            </section>

            <section className="border-b">
                <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
                    <div className="mb-12 max-w-2xl">
                        <p className="mb-3 font-mono text-muted-foreground text-xs uppercase tracking-[0.2em]">
                            Built for every role
                        </p>
                        <h2 className="font-semibold text-2xl text-foreground tracking-tight md:text-3xl">
                            Built for the people who run the work.
                        </h2>
                        <p className="mt-3 text-muted-foreground">
                            Purpose-built workflows for every role that depends on clarity, focus, and momentum.
                        </p>
                    </div>

                    <div className="space-y-16 md:space-y-24">
                        {FEATURED_PERSONAS.map((persona, index) => (
                            <FeaturedPersonaRow
                                key={persona.title}
                                persona={persona}
                                reverse={index % 2 === 1}
                            />
                        ))}
                    </div>

                    <div className="mt-16 grid gap-6 border-t pt-16 md:grid-cols-2 md:gap-8">
                        {COMPACT_PERSONAS.map((persona) => (
                            <CompactPersonaCard key={persona.title} persona={persona} />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

const FeaturedPersonaRow = ({ persona, reverse }: { persona: Persona; reverse: boolean }) => {
    return (
        <article className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div
                className={cn(
                    "relative overflow-hidden rounded-xl border bg-gradient-to-b from-muted/30 to-background",
                    reverse && "md:order-2"
                )}
            >
                {persona.illustration}
            </div>
            <div className={cn("flex flex-col", reverse && "md:order-1")}>
                <p className="mb-3 font-mono text-muted-foreground text-xs uppercase tracking-[0.2em]">
                    {persona.title}
                </p>
                <h3 className="font-semibold text-2xl text-foreground tracking-tight md:text-3xl">
                    {persona.tagline}
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">{persona.description}</p>
                <div className="mt-6">
                    <Link href={persona.href}>
                        <Button type="button" variant="outline">
                            Learn more
                        </Button>
                    </Link>
                </div>
            </div>
        </article>
    );
};

const CompactPersonaCard = ({ persona }: { persona: Persona }) => {
    return (
        <article className="group flex flex-col rounded-xl border bg-gradient-to-b from-muted/20 to-background p-8 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-sm">
            <h3 className="font-semibold text-foreground text-xl tracking-tight">{persona.title}</h3>
            <p className="mt-2 font-medium text-foreground/80">{persona.tagline}</p>
            <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{persona.description}</p>
            <Link className="mt-auto pt-6" href={persona.href}>
                <Button
                    className="px-0 text-foreground hover:bg-transparent hover:underline"
                    type="button"
                    variant="ghost"
                >
                    Learn more →
                </Button>
            </Link>
        </article>
    );
};
