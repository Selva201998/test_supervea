"use client";

import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import type React from "react";
import { useRef } from "react";
import Container from "@/components/common/container";
import Gmail from "@/components/icons/gmail";
import GoogleCalendar from "@/components/icons/google-calendar";
import JIRA from "@/components/icons/jira";
import Notion from "@/components/icons/notion";
import Salesforce from "@/components/icons/salesforce";
import Slack from "@/components/icons/slack";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import SectionBadge from "./section-badge";

type FeatureItemProps = {
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    position: string;
    delay: number;
};

const featuresData: FeatureItemProps[] = [
    {
        title: "Gmail",
        description: "Integrate with Gmail to manage emails.",
        icon: <Gmail />,
        color: "",
        position: "left-[2%] top-[10%] sm:left-[5%] md:top-[20%]",
        delay: 0.1,
    },
    {
        title: "Google Calendar",
        description: "Sync events and meetings with Google Calendar.",
        icon: <GoogleCalendar />,
        color: "",
        position: "right-[2%] top-[25%] sm:right-[5%] md:top-[15%]",
        delay: 0.2,
    },
    {
        title: "Notion",
        description: "Organize notes and documents with Notion.",
        icon: <Notion />,
        color: "",
        position: "left-[2%] bottom-[25%] sm:left-[15%] md:bottom-[30%]",
        delay: 0.3,
    },
    {
        title: "JIRA",
        description: "Track issues and bugs with JIRA.",
        icon: <JIRA />,
        color: "",
        position: "right-[2%] bottom-[20%] sm:right-[5%] md:bottom-[25%]",
        delay: 0.4,
    },
    {
        title: "Slack",
        description: "Team communication with Slack.",
        icon: <Slack />,
        color: "",
        position: "left-[50%] -translate-x-1/2 bottom-[5%] md:left-[40%] md:bottom-[10%]",
        delay: 0.5,
    },
    {
        title: "Salesforce",
        description: "Manage Salesforce data.",
        icon: <Salesforce />,
        color: "",
        position: "right-[15%] bottom-[45%] sm:right-[15%] md:bottom-[45%]",
        delay: 0.5,
    },
];

export function Integrations() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const bgY1 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const bgY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

    return (
        <section className="relative w-full overflow-hidden py-6 lg:py-16">
            <motion.div
                className="-top-1/2 -left-1/4 absolute h-full w-1/2 rounded-full bg-gradient-to-br from-primary/5 to-primary/5 opacity-70 blur-3xl dark:opacity-40"
                style={{ y: bgY1 }}
            />
            <motion.div
                className="-bottom-1/2 -right-1/4 absolute h-full w-1/2 rounded-full bg-gradient-to-tl from-secondary/20 to-secondary/5 opacity-70 blur-3xl dark:opacity-40"
                style={{ y: bgY2 }}
            />

            <div className="pointer-events-none absolute inset-0 bg-[length:20px_20px] bg-[url('/placeholder.svg?height=20&width=20')] opacity-[0.02] dark:opacity-[0.03]" />

            <div className="container relative px-4 md:px-6" ref={containerRef}>
                <div className="flex flex-col items-center gap-3 text-center">
                    <Container animation="fadeDown" className="mb-6" delay={0.3}>
                        <SectionBadge title="Integrations" />
                    </Container>
                    <div className="text-center">
                        <h2 className="text-balance font-semibold text-2xl md:text-4xl">
                            Integrate with your favorite tools
                        </h2>
                        <p className="mt-3 text-md text-muted-foreground">
                            Connect seamlessly with popular platforms and services to enhance your workflow.
                        </p>
                    </div>
                </div>

                <div className="relative min-h-[500px] md:min-h-[600px] lg:min-h-[700px]">
                    <motion.div
                        className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 via-primary/10 to-transparent sm:h-64 sm:w-64 md:h-80 md:w-80 lg:h-96 lg:w-96"
                        initial={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        viewport={{ once: true }}
                        whileInView={{ opacity: 1, scale: 1 }}
                    >
                        <div className="flex h-36 w-36 items-center justify-center rounded-full border border-border/50 bg-background p-6 shadow-lg backdrop-blur-sm sm:h-48 sm:w-48 md:h-64 md:w-64 lg:h-72 lg:w-72">
                            <div className="text-center">
                                <h3 className="mb-2 font-bold text-lg md:text-2xl">Tools</h3>
                                <p className="mb-4 text-muted-foreground text-xs sm:text-sm">
                                    Connect your favorite tools to enhance your workflow.
                                </p>
                                <Button className="group" size="sm">
                                    View More
                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>

                    {featuresData.map((feature) => (
                        <FeatureItem key={feature?.title} {...feature} />
                    ))}
                </div>

                {/* <div className="mt-12 flex justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        viewport={{ once: true }}
                        whileInView={{ opacity: 1, y: 0 }}
                    >
                        <Button className="group" size="lg" variant="outline">
                            View More
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </motion.div>
                </div> */}
            </div>
        </section>
    );
}

function FeatureItem({ title, description, icon, color, position, delay }: FeatureItemProps) {
    return (
        <motion.div
            className={cn("absolute", position)}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
        >
            <motion.div
                className="flex max-w-[150px] items-start gap-3 rounded-lg border border-border/50 bg-background/80 p-3 shadow-lg backdrop-blur-sm md:max-w-[200px]"
                whileHover={{ scale: 1.05 }}
            >
                <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white", color)}>
                    {icon}
                </div>
                <div>
                    <h4 className="font-medium text-xs md:text-sm">{title}</h4>
                    <p className="text-[0.7rem] text-muted-foreground md:text-xs">{description}</p>
                </div>
            </motion.div>
        </motion.div>
    );
}
