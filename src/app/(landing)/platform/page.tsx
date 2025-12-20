"use client";

import type { Variants } from "motion/react";
import Link from "next/link";
import IntegrationIllustration1 from "@/components/platform/assets/integration-illustration1";
import IntegrationIllustration2 from "@/components/platform/assets/integration-illustration2";
import IntegrationIllustration3 from "@/components/platform/assets/integration-illustration3";
import IntegrationIllustration4 from "@/components/platform/assets/integration-illustration4";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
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

export default function PlatformPage() {
    return (
        <main>
            <section className="relative overflow-hidden border-b">
                <AnimatedGridPattern
                    className={cn(
                        "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
                        "inset-x-0 inset-y-[30%] skew-y-12"
                    )}
                    duration={3}
                    maxOpacity={0.1}
                    numSquares={30}
                />
                <div className="relative pt-20">
                    <div
                        aria-hidden
                        className="absolute inset-0 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--color-background)_75%)]"
                    />

                    <div className="mx-auto max-w-7xl px-6">
                        <AnimatedGroup variants={transitionVariants as Variants}>
                            <div className="max-w-xl">
                                <h2 className="text-balance font-semibold text-3xl text-foreground md:text-4xl">
                                    <span className="font-medium text-muted-foreground">Work Smarter Not Harder,</span>{" "}
                                    With Agentic AI By Your Side
                                </h2>
                            </div>
                            <p className="mt-4 mb-8 text-lg text-muted-foreground">
                                Supervea is your intelligent partner that automates scheduling, coordination, and admin
                                work — helping you focus on what truly moves the needle.
                            </p>
                        </AnimatedGroup>
                    </div>
                </div>
            </section>
            <section className="border-b">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="space-y-6 border-foreground/5 [--color-border:color-mix(in_oklab,var(--color-foreground)10%,transparent)] sm:space-y-0 sm:divide-y">
                        <div className="grid sm:grid-cols-5 sm:divide-x">
                            <div className="row-start-1 flex items-center justify-center sm:col-span-2 sm:row-start-auto">
                                <IntegrationIllustration4 />
                            </div>
                            <div className="mt-6 flex py-2 align-center sm:col-span-3 sm:mt-0 sm:border-l sm:pl-12">
                                <div className="m-auto">
                                    <h3 className="font-semibold text-foreground text-xl">Executive Assistants</h3>
                                    <p className="mt-4 text-lg text-muted-foreground">
                                        Simplify how you handle schedules, messages, and tasks.
                                    </p>
                                    <p>
                                        Eliminate administrative blockers, handling repeat duties via AI so you can
                                        spend time on important work, like building relationships and making key
                                        decisions.
                                    </p>
                                    <Link href="/executive-assistants">
                                        <Button className="mt-4" variant={"outline"}>
                                            Learn More
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-5 sm:divide-x">
                            <div className="flex py-2 align-center sm:col-span-3 sm:border-r sm:pr-12">
                                <div className="m-auto">
                                    <h3 className="font-semibold text-foreground text-xl">
                                        Fractional Executives and Entrepreneurs
                                    </h3>
                                    <p className="mt-4 text-lg text-muted-foreground">
                                        Drive strategy and results without the full-time overhead.
                                    </p>
                                    <p>
                                        Stay stress-free. Let AI take care of tasks like analysis, planning and
                                        approvals for all your engagements. No more getting stuck or missing
                                        opportunities, just get more done.
                                    </p>
                                    <Link href="/entrepreneurs">
                                        <Button className="mt-4" variant={"outline"}>
                                            Learn More
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                            <div className="row-start-1 flex items-center justify-center sm:col-span-2 sm:row-start-auto">
                                <IntegrationIllustration1 />
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-5 sm:divide-x">
                            <div
                                className="row-start-1 flex items-center justify-center sm:col-span-2 sm:row-start-auto"
                                style={{
                                    maskImage: "linear-gradient(#000 50%,transparent)",
                                    width: "100%",
                                }}
                            >
                                <IntegrationIllustration2 />
                            </div>
                            <div className="mt-6 flex py-2 align-center sm:col-span-3 sm:mt-0 sm:border-l sm:pl-12">
                                <div className="m-auto">
                                    <h3 className="font-semibold text-foreground text-xl">Professionals</h3>
                                    <p className="mt-4 text-lg text-muted-foreground">
                                        Save time, stay organized, and focus on what matters most.
                                    </p>
                                    <p>
                                        Keep yourself organised and in control. Save time on repetitive tasks, expedite
                                        decision making and reduce your workload.
                                    </p>
                                    <Link href="/professionals">
                                        <Button className="mt-4" variant={"outline"}>
                                            Learn More
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-5 sm:divide-x">
                            <div className="flex py-2 align-center sm:col-span-3 sm:border-r sm:pr-12">
                                <div className="m-auto">
                                    <h3 className="font-semibold text-foreground text-xl">Consultants</h3>
                                    <p className="mt-4 text-lg text-muted-foreground">
                                        Deliver insights faster and collaborate seamlessly with clients.
                                    </p>
                                    <p>
                                        Save time and effort automating mundane tasks like client coordination, meeting
                                        prep, and report drafting. Concentrate on solving problems, delivering insights,
                                        and building client trust.
                                    </p>
                                    <Link href="/consultants">
                                        <Button className="mt-4" variant={"outline"}>
                                            Learn More
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                            <div
                                className="row-start-1 flex items-center justify-center sm:col-span-2 sm:row-start-auto"
                                style={{
                                    maskImage: "radial-gradient(circle at center, #F8F8F8 30%, transparent 45%)",
                                    width: "100%",
                                }}
                            >
                                <IntegrationIllustration3 />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
