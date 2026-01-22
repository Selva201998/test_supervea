"use client";

import { Bell, Calendar, CheckSquare, Mail, Plane, Rocket, Target, UtensilsCrossed } from "lucide-react";
import { motion } from "motion/react";
import type { ComponentType, SVGProps } from "react";
import { useState } from "react";
import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import PageTitle from "@/components/common/page-title";
import { ExpandingArrow } from "@/components/icons/expanding-arrow";
import SectionBadge from "@/components/landing/blocks/section-badge";
import { Card } from "@/components/ui/card";

const ICON_SIZE = "h-8 w-8";
const CARD_TRANSITION_DURATION = 0.3;
const DELAY_ONE = 0.5;
const DELAY_TWO = 0.1;

type FeatureItem = {
    id: number;
    title: string;
    description: string;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
};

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

const renderDetail = (f: FeatureItem) => {
    switch (f.title) {
        case "Email Management":
            return (
                <>
                    <p>Reduces email overload; saves time on routine correspondence.</p>
                    <ul className="list-inside list-disc space-y-1">
                        <li>Summarises threads and identifies action items</li>
                        <li>Prioritises emails based on tone, urgency and context</li>
                        <li>Drafts responses in your voice</li>
                        <li>Handles multi-lingual communication</li>
                        <li>Shares Email Insights and Trends</li>
                    </ul>
                </>
            );
        case "Travel Planning":
            return (
                <>
                    <p>Simplifies travel logistics and reduces errors in expenses.</p>
                    <ul className="list-inside list-disc space-y-1">
                        <li>Books flights, hotels, and transport according to preferences</li>
                        <li>Integrates with calendars and work tools</li>
                        <li>Automates expenses and reimbursements</li>
                        <li>Provides travel analytics</li>
                    </ul>
                </>
            );
        case "Smart Task Management":
            return (
                <>
                    <p>Enhances project tracking and delegation efficiency.</p>
                    <ul className="list-inside list-disc space-y-1">
                        <li>Converts emails into actionable tasks</li>
                        <li>Tracks KPIs and milestones across tools</li>
                        <li>Automates workflows (onboarding, approvals)</li>
                        <li>Centralises insights across platforms</li>
                    </ul>
                </>
            );
        case "Meal Coordination":
            return (
                <>
                    <p>Streamlines team meals and event coordination.</p>
                    <ul className="list-inside list-disc space-y-1">
                        <li>Collects dietary preferences and restrictions</li>
                        <li>Manages orders, budgets, and reconciliations</li>
                        <li>Suggests approved vendors by location</li>
                        <li>Saves preferences for future events</li>
                        <li>Provides meal planning analytics</li>
                    </ul>
                </>
            );
        case "Strategic Insights":
            return (
                <>
                    <p>Provides smart, data-driven guidance efficiently.</p>
                    <ul className="list-inside list-disc space-y-1">
                        <li>Identifies productivity patterns and time drains</li>
                        <li>Highlights top collaborators and key networks</li>
                        <li>Predictive alerts for risks and bottlenecks</li>
                        <li>Personalised workflow optimisation suggestions</li>
                        <li>Tracks productivity metrics over time</li>
                    </ul>
                </>
            );
        case "Calendar Scheduling":
            return (
                <>
                    <p>Optimises schedules to protect focus and improve efficiency.</p>
                    <ul className="list-inside list-disc space-y-1">
                        <li>Finds optimal meeting times for all attendees</li>
                        <li>Automatically protects focus time blocks</li>
                        <li>Resolves conflicts with smart alternatives</li>
                        <li>Context-aware planning using travel/task data</li>
                        <li>Analytics on meeting hours and time usage</li>
                    </ul>
                </>
            );
        case "Reminder System":
            return (
                <>
                    <p>Proactive notifications for deadlines and important tasks.</p>
                    <ul className="list-inside list-disc space-y-1">
                        <li>Smart reminders based on emails & tasks</li>
                        <li>Escalates urgent items with multi-channel alerts</li>
                        <li>Links reminders to documents & conversations</li>
                        <li>Custom snooze options by priority</li>
                        <li>Completion confirmation to avoid missed tasks</li>
                    </ul>
                </>
            );
        case "Goal Tracking":
            return (
                <>
                    <p>Monitors progress toward weekly & monthly objectives.</p>
                    <ul className="list-inside list-disc space-y-1">
                        <li>Breaks goals into manageable tasks</li>
                        <li>Dashboards & milestone trackers</li>
                        <li>Weekly progress summary reports</li>
                        <li>Aligns daily tasks with strategic objectives</li>
                        <li>Supports progress updates & team alignment</li>
                    </ul>
                </>
            );
        default:
            return <p>{f.description}</p>;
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
                initial={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: CARD_TRANSITION_DURATION }}
                whileHover={{ scale: 1.03 }}
            >
                <Card className="group relative h-full overflow-hidden border border-border/30 bg-card/40 p-4 shadow-sm backdrop-blur-sm transition-all duration-300 ease-out hover:border-primary/50 hover:bg-card/60 hover:shadow-xl">
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative z-10 flex items-center gap-2">
                        <Icon
                            className={`${ICON_SIZE} transition-transform duration-300 group-hover:scale-110`}
                            strokeWidth={1.2}
                        />
                        <h3 className="whitespace-pre-wrap font-semibold text-foreground text-sm">{feature.title}</h3>
                    </div>
                    <p className="relative z-10 mt-1 line-clamp-2 text-muted-foreground text-xs">
                        {feature.description}
                    </p>
                    <button
                        aria-label={`View details for ${feature.title}`}
                        className="m-0 flex cursor-pointer items-center gap-1 p-0 align-baseline text-primary text-xs transition-transform duration-200 hover:underline focus:outline-none"
                        onClick={() => onLearnMore(feature)}
                        type="button"
                    >
                        Learn More
                        <ExpandingArrow className="-ml-1 invisible h-4 w-4 text-neutral-700 group-aria-selected:visible sm:group-hover:visible dark:text-white/80" />
                    </button>
                </Card>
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
                        <PageTitle title="Smarter tools, sharper decisions" />
                    </Container>

                    <Container animation="fadeUp" delay={0.4}>
                        <p className="mx-auto max-w-2xl text-gray-600 text-sm md:text-base">
                            Your essential AI-powered features for enhanced productivity.
                        </p>
                    </Container>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-10 md:grid-cols-3 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <FeatureCard
                            delay={DELAY_ONE + index * DELAY_TWO}
                            feature={feature}
                            key={feature.id}
                            onLearnMore={setSelectedFeature}
                        />
                    ))}
                </div>
            </MaxWidthWrapper>

            {selectedFeature && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <button
                        aria-label="Close modal"
                        className="absolute inset-0"
                        onClick={() => setSelectedFeature(null)}
                        type="button"
                    />
                    <div className="w-full max-w-sm rounded-lg bg-background p-4 text-left shadow-xl outline">
                        <h2 className="mb-2 font-semibold text-base">{selectedFeature.title}</h2>
                        <div>{renderDetail(selectedFeature)}</div>
                    </div>
                </div>
            )}
        </section>
    );
}
