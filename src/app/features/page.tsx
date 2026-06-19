"use client";

import { Bell, Calendar, CheckSquare, Mail, Plane, Rocket, Target, UtensilsCrossed } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { useState } from "react";
import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import PageTitle from "@/components/common/page-title";
import SectionBadge from "@/components/landing/blocks/section-badge";

const CARD_TRANSITION_DURATION = 0.3;
const DELAY_ONE = 0.5;
const DELAY_TWO = 0.1;
const TRAILING_SLASH_REGEX = /\/$/;
const WORKFLOW_BUILDER_URL = process.env.NEXT_PUBLIC_WORKFLOW_BUILDER_URL ?? "http://localhost:3001";
const POLICY_WORKFLOW_BUILDER_URL = `${WORKFLOW_BUILDER_URL.replace(
    TRAILING_SLASH_REGEX,
    ""
)}/?template=policy-governed`;

interface FeatureItem {
    description: string;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    id: number;
    title: string;
}

const features: FeatureItem[] = [
    {
        id: 1,
        title: "Smart Task Management",
        description: "Intelligently prioritizes and organizes your daily tasks.",
        icon: CheckSquare,
    },
    {
        id: 2,
        title: "Strategic Insights",
        description: "Provides smart, data-driven guidance efficiently.",
        icon: Rocket,
    },
    {
        id: 3,
        title: "Travel Planning",
        description: "Seamlessly coordinates travel arrangements and itineraries.",
        icon: Plane,
    },
    {
        id: 4,
        title: "Meal Coordination",
        description: "Manages meal planning and dietary preferences.",
        icon: UtensilsCrossed,
    },
    {
        id: 5,
        title: "Email Management",
        description: "Streamlines email workflows and responses.",
        icon: Mail,
    },
    {
        id: 6,
        title: "Calendar Scheduling",
        description: "Optimizes meeting schedules and time blocking.",
        icon: Calendar,
    },
    {
        id: 7,
        title: "Reminder System",
        description: "Proactive notifications for important deadlines.",
        icon: Bell,
    },
    {
        id: 8,
        title: "Goal Tracking",
        description: "Monitors progress toward personal objectives.",
        icon: Target,
    },
];

// Visual illustrations per feature — unique SVG for each card
const FeatureVisual = ({ title }: { title: string }) => {
    switch (title) {
        case "Smart Task Management":
            return (
                <div className="flex w-full flex-col gap-2 px-2">
                    {["High priority", "In progress", "Completed"].map((label, i) => (
                        <div className="flex items-center gap-2" key={i}>
                            <div
                                className={`h-2 w-2 shrink-0 rounded-full ${i === 0 ? "bg-red-400" : i === 1 ? "bg-amber-400" : "bg-emerald-400"}`}
                            />
                            <div className="h-2 flex-1 rounded-full bg-border" />
                            <span className="shrink-0 text-[10px] text-muted-foreground/50">{label}</span>
                        </div>
                    ))}
                </div>
            );
        case "Strategic Insights":
            return (
                <div className="flex h-12 w-full items-end gap-1.5 px-4">
                    {[3, 5, 4, 7, 6, 8, 7].map((h, i) => (
                        <div
                            className="flex-1 rounded-sm bg-foreground/10 transition-all"
                            key={i}
                            style={{ height: `${h * 6}px` }}
                        />
                    ))}
                </div>
            );
        case "Travel Planning":
            return (
                <div className="flex w-full items-center justify-between px-2">
                    {["NYC", "→", "LHR", "→", "DXB"].map((item, i) => (
                        <span
                            className={`font-mono text-xs ${item === "→" ? "text-muted-foreground/30" : "font-semibold text-foreground/60"}`}
                            key={i}
                        >
                            {item}
                        </span>
                    ))}
                </div>
            );
        case "Meal Coordination":
            return (
                <div className="grid w-full grid-cols-3 gap-1.5 px-2">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, i) => (
                        <div className="flex flex-col items-center gap-1" key={i}>
                            <div className="h-6 w-full rounded border border-border/40 bg-foreground/8" />
                            <span className="text-[9px] text-muted-foreground/40">{day}</span>
                        </div>
                    ))}
                </div>
            );
        case "Email Management":
            return (
                <div className="flex w-full flex-col gap-1.5 px-2">
                    {[
                        { label: "From: CEO", dot: "bg-red-400", w: "w-3/4" },
                        { label: "Meeting notes", dot: "bg-amber-400", w: "w-1/2" },
                        { label: "FYI: Q4 report", dot: "bg-foreground/10", w: "w-2/3" },
                    ].map((row, i) => (
                        <div className="flex items-center gap-2" key={i}>
                            <div className={`h-1.5 w-1.5 shrink-0 rounded-full ${row.dot}`} />
                            <div className={`h-2 rounded-full bg-border ${row.w}`} />
                        </div>
                    ))}
                </div>
            );
        case "Calendar Scheduling":
            return (
                <div className="grid w-full grid-cols-5 gap-1 px-2">
                    {Array.from({ length: 10 }).map((_, i) => (
                        <div
                            className={`flex h-5 items-center justify-center rounded font-mono text-[9px] ${i === 2 ? "bg-foreground text-background" : i === 6 || i === 7 ? "border border-border bg-foreground/10" : "bg-border/40"}`}
                            key={i}
                        >
                            {i === 2 ? "●" : ""}
                        </div>
                    ))}
                </div>
            );
        case "Reminder System":
            return (
                <div className="flex w-full flex-col gap-2 px-2">
                    {[
                        { text: "Standup in 10 min", active: true },
                        { text: "Submit report", active: false },
                    ].map((item, i) => (
                        <div
                            className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs ${item.active ? "border-foreground/20 bg-foreground/5 text-foreground/70" : "border-border/30 text-muted-foreground/40"}`}
                            key={i}
                        >
                            <Bell className="h-3 w-3 shrink-0" strokeWidth={1.5} />
                            {item.text}
                        </div>
                    ))}
                </div>
            );
        case "Goal Tracking":
            return (
                <div className="flex w-full flex-col gap-2 px-2">
                    {[
                        { label: "Q2 Revenue", pct: 72 },
                        { label: "Team Growth", pct: 45 },
                    ].map((g, i) => (
                        <div className="flex flex-col gap-1" key={i}>
                            <div className="flex justify-between">
                                <span className="text-[10px] text-muted-foreground/50">{g.label}</span>
                                <span className="text-[10px] text-muted-foreground/50">{g.pct}%</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-border">
                                <div className="h-full rounded-full bg-foreground/40" style={{ width: `${g.pct}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            );
        default:
            return null;
    }
};

const getModalContent = (title: string): { summary: string; points: string[] } => {
    // ... keep your exact existing getModalContent function unchanged
    switch (title) {
        case "Email Management":
            return {
                summary: "Reduces email overload and keeps your inbox focused on what matters most.",
                points: [
                    "Summarizes long threads and identifies critical action items instantly.",
                    "Prioritizes inbox based on tone, urgency, and professional context.",
                    "Drafts high-quality responses in your professional voice with multi-lingual support.",
                    "Provides insights into communication trends and network health.",
                ],
            };
        case "Travel Planning":
            return {
                summary: "Simplifies travel logistics and reduces errors in expenses.",
                points: [
                    "Books flights, hotels, and transport according to preferences.",
                    "Integrates with calendars and work tools to prevent scheduling overlaps.",
                    "Automates expenses and reimbursements.",
                    "Provides travel analytics and cost-saving suggestions.",
                ],
            };
        case "Smart Task Management":
            return {
                summary: "Converts communications into actionable tasks across all your platforms.",
                points: [
                    "Automatically converts emails and messages into tracked project tasks.",
                    "Monitors KPIs and project milestones from a single centralized view.",
                    "Deploys automated workflows for repetitive processes like onboarding.",
                    "Centralizes insights across all operational tools for data-driven delegation.",
                ],
            };
        case "Meal Coordination":
            return {
                summary: "Streamlines team meals and events while managing budgets efficiently.",
                points: [
                    "Collects dietary preferences and restrictions for seamless event coordination.",
                    "Manages orders, budgets, and reconciliations with approved vendors.",
                    "Saves individual preferences for personalized future catering.",
                    "Provides meal planning analytics to optimize spend and reduce waste.",
                ],
            };
        case "Strategic Insights":
            return {
                summary: "Identifies productivity patterns and highlights key opportunities.",
                points: [
                    "Identifies productivity patterns and time drains across your workflow.",
                    "Highlights top collaborators and key networks for organizational synergy.",
                    "Offers predictive alerts for risks and bottlenecks before they impact you.",
                    "Generates personalized optimization suggestions and tracks metrics over time.",
                ],
            };
        case "Calendar Scheduling":
            return {
                summary: "Optimizes your schedule to protect focus time and resolve conflicts automatically.",
                points: [
                    "Protects focus time and finds optimal meeting slots for all attendees.",
                    "Resolves scheduling conflicts with smart, context-aware alternatives.",
                    "Uses travel and task data for realistic transitions between events.",
                    "Delivers analytics on meeting hours and time usage to improve efficiency.",
                ],
            };
        case "Reminder System":
            return {
                summary: "Ensures critical deadlines and tasks are never missed.",
                points: [
                    "Triggers proactive notifications based on emails, tasks, and documents.",
                    "Escalates urgent items via multi-channel alerts for critical tasks.",
                    "Features custom snooze options linked directly to relevant conversations.",
                    "Provides completion confirmations to maintain a clear record of objectives.",
                ],
            };
        case "Goal Tracking":
            return {
                summary: "Keeps strategic objectives visible and teams aligned on progress.",
                points: [
                    "Breaks goals into manageable tasks with weekly and monthly tracking.",
                    "Provides visual dashboards and milestone trackers for strategic objectives.",
                    "Generates weekly progress summary reports aligned to long-term results.",
                    "Supports real-time updates to ensure team alignment and accountability.",
                ],
            };
        default:
            return { summary: "", points: [] };
    }
};

function FeatureCard({
    feature,
    onLearnMore,
    delay,
}: {
    feature: FeatureItem;
    onLearnMore: (f: FeatureItem) => void;
    delay: number;
}) {
    const Icon = feature.icon;

    return (
        <Container animation="fadeUp" delay={delay}>
            <motion.div
                animate={{ opacity: 1, scale: 1 }}
                className="h-full"
                initial={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: CARD_TRANSITION_DURATION }}
                whileHover={{ scale: 1.02 }}
            >
                <button
                    className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border/40 bg-card text-left shadow-sm transition-all duration-200 hover:border-border hover:bg-muted/20 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    onClick={() => onLearnMore(feature)}
                    type="button"
                >
                    {/* TOP: Text content */}
                    <div className="p-5 pb-4">
                        <div className="mb-1.5 flex items-center gap-2">
                            <Icon className="h-4 w-4 text-foreground/50" strokeWidth={1.5} />
                            <h3 className="font-semibold text-foreground text-sm leading-snug">{feature.title}</h3>
                        </div>
                        <p className="line-clamp-2 text-muted-foreground text-xs leading-relaxed">
                            {feature.description}
                        </p>
                    </div>

                    {/* BOTTOM: Visual illustration area — v0 style */}
                    <div className="mx-4 mb-4 flex min-h-[80px] flex-1 items-center justify-center rounded-xl border border-border/30 bg-muted/30 px-3 py-4">
                        <FeatureVisual title={feature.title} />
                    </div>

                    {/* Learn more */}
                    <div className="flex items-center gap-1 px-5 pb-4 font-medium text-primary text-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        Learn more
                        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                        </svg>
                    </div>
                </button>
            </motion.div>
        </Container>
    );
}

export default function Features() {
    const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(null);

    return (
        <section id="features">
            <MaxWidthWrapper className="border-r border-l py-6 lg:py-16">
                <div className="flex flex-col items-center gap-3 text-center">
                    <Container animation="fadeDown" className="mb-2" delay={0.3}>
                        <SectionBadge title="Feature Benefits" />
                    </Container>
                    <Container animation="fadeUp" delay={0.3}>
                        <PageTitle title="Smarter Workflows, Better Execution" />
                    </Container>
                    <Container animation="fadeUp" delay={0.4}>
                        <p className="mt-3 text-center text-sm opacity-75">
                            Your AI-native capabilities for intelligent coordination, automation, and operational
                            clarity.
                        </p>
                    </Container>
                </div>

                <div className="grid auto-rows-fr grid-cols-2 gap-4 pt-10 md:grid-cols-4 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <FeatureCard
                            delay={DELAY_ONE + index * DELAY_TWO}
                            feature={feature}
                            key={feature.id}
                            onLearnMore={setSelectedFeature}
                        />
                    ))}
                </div>

                <Container animation="fadeUp" delay={0.4}>
                    <div className="mt-12 flex flex-col items-center gap-6 text-center">
                        {/* Instant Workflow page preview */}
                        <div className="w-full max-w-4xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg ring-1 ring-black/5">
                            <Image
                                alt="Supervea Instant Workflow — describe a task and Supervea builds and runs the workflow"
                                className="h-auto w-full"
                                height={1481}
                                priority
                                sizes="(max-width: 768px) 100vw, 56rem"
                                src="/assets/app-instant-workflow-light.png"
                                width={1920}
                            />
                        </div>
                        <div className="w-full max-w-4xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg ring-1 ring-black/5">
                            <Image
                                alt="Supervea Policy Governed Workflow builder preview"
                                className="h-auto w-full"
                                height={1080}
                                sizes="(max-width: 768px) 100vw, 56rem"
                                src="/assets/app-policy-governed-workflow-light.png"
                                width={1920}
                            />
                        </div>
                        <p className="text-sm opacity-75">
                            Ready to see it in action? Build your first automation with Instant Workflow — or set up a
                            secure, governed one.
                        </p>
                        <div className="flex flex-col items-center gap-3 sm:flex-row">
                            <Link
                                className="rounded-md bg-foreground px-5 py-2.5 font-medium text-background text-sm transition-opacity hover:opacity-90"
                                href="/workspace/workflow"
                            >
                                Try Instant Workflow
                            </Link>
                            <Link
                                className="rounded-md border border-foreground/20 px-5 py-2.5 font-medium text-foreground text-sm transition-colors hover:bg-foreground/5"
                                href={POLICY_WORKFLOW_BUILDER_URL}
                            >
                                Try Policy Governed Workflow
                            </Link>
                        </div>
                    </div>
                </Container>
            </MaxWidthWrapper>

            {/* Modal — completely unchanged */}
            {selectedFeature &&
                (() => {
                    const Icon = selectedFeature.icon;
                    const { summary, points } = getModalContent(selectedFeature.title);
                    return (
                        <div className="fixed inset-0 z-50 flex items-center justify-center">
                            <motion.div
                                animate={{ opacity: 1 }}
                                className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                                exit={{ opacity: 0 }}
                                initial={{ opacity: 0 }}
                                onClick={() => setSelectedFeature(null)}
                            />
                            <motion.div
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-950"
                                exit={{ opacity: 0, y: 16, scale: 0.97 }}
                                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                                transition={{ type: "spring", damping: 28, stiffness: 320 }}
                            >
                                <div className="flex items-start justify-between border-slate-100 border-b px-6 pt-6 pb-4 dark:border-slate-800">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
                                            <Icon
                                                className="h-10 w-10 text-neutral-500 dark:text-neutral-400"
                                                strokeWidth={1.5}
                                            />
                                        </div>
                                        <div>
                                            <h2 className="font-semibold text-foreground text-sm leading-tight">
                                                {selectedFeature.title}
                                            </h2>
                                            <p className="mt-0.5 text-foreground text-sm leading-snug">
                                                {selectedFeature.description}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        className="ml-4 shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                                        onClick={() => setSelectedFeature(null)}
                                    >
                                        <span className="sr-only">Close</span>
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                d="M6 18L18 6M6 6l12 12"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                            />
                                        </svg>
                                    </button>
                                </div>
                                <div className="px-6 py-5">
                                    {summary && (
                                        <p className="mb-4 text-muted-foreground text-sm leading-relaxed">{summary}</p>
                                    )}
                                    <ul className="space-y-3">
                                        {points.map((point, i) => (
                                            <li key={i}>
                                                <p className="text-muted-foreground text-sm leading-relaxed">{point}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </div>
                    );
                })()}
        </section>
    );
}
