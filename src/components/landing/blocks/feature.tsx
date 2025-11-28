"use client";

import { Bell, Calendar, CheckSquare, Mail, Plane, Target, TrendingUp, UtensilsCrossed } from "lucide-react";
import { motion } from "motion/react";
import type { ComponentType, SVGProps } from "react";
import React, { useState } from "react";
import Container from "@/components/common/container";
import { Card } from "@/components/ui/card";
import SectionBadge from "./section-badge";

// --------------------------
// CONSTANTS (No Magic Numbers)
// --------------------------
const ICON_SIZE = "h-12 w-12";
const CARD_TRANSITION_DURATION = 0.6;
const CARD_DELAY_STEP = 0.1;
const ICON_HOVER_SCALE = 1.15;
const ICON_HOVER_ROTATE = 5;
const DESCRIPTION_Y_OFFSET = 10;
const SECTION_PADDING = "py-6 lg:py-16";

// ----------------------
// TYPES
// ----------------------
type FeatureItem = {
    id: number;
    title: string;
    description: string;
    // Accept any SVG component (e.g. lucide icons forward-ref exotic components)
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    accentColor?: string;
};

// ----------------------
// DATA
// ----------------------
const features: FeatureItem[] = [
    {
        id: 1,
        title: "Smart Task Management",
        description: "Intelligently prioritizes and organizes your daily tasks",
        icon: CheckSquare,
        // accentColor: "text-emerald-400",
    },
    {
        id: 2,
        title: "Strategic Insights",
        description: "Provides data-driven recommendations for better productivity",
        icon: TrendingUp,
        // accentColor: "text-blue-400",
    },
    {
        id: 3,
        title: "Travel Planning",
        description: "Seamlessly coordinates travel arrangements and itineraries",
        icon: Plane,
        // accentColor: "text-orange-400",
    },
    {
        id: 4,
        title: "Meal Coordination",
        description: "Manages meal planning and dietary preferences",
        icon: UtensilsCrossed,
        // accentColor: "text-pink-400",
    },
    {
        id: 5,
        title: "Email Management",
        description: "Streamlines email workflows and responses",
        icon: Mail,
        // accentColor: "text-violet-400",
    },
    {
        id: 6,
        title: "Calendar Scheduling",
        description: "Optimizes meeting schedules and time blocking",
        icon: Calendar,
        // accentColor: "text-indigo-400",
    },
    {
        id: 7,
        title: "Reminder System",
        description: "Proactive notifications for important deadlines",
        icon: Bell,
        // accentColor: "text-red-400",
    },
    {
        id: 8,
        title: "Goal Tracking",
        description: "Monitors progress towards weekly and monthly objectives",
        icon: Target,
        // accentColor: "text-green-400",
    },
];

// ----------------------
// FEATURE MODAL
// ----------------------
const FeatureModal: React.FC<{ feature: FeatureItem; onClose: () => void }> = ({ feature, onClose }) => {
    const titleId = "feature-modal-title";
    const closeRef = React.useRef<HTMLButtonElement | null>(null);

    React.useEffect(() => {
        // focus close button when modal opens
        closeRef.current?.focus();

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [onClose]);

    const renderDetail = (f: FeatureItem) => {
        switch (f.title) {
            case "Email Management":
                return (
                    <>
                        <p className="mb-2 text-muted-foreground text-sm">
                            Reduces email overload; saves time on routine correspondence
                        </p>
                        <ul className="list-inside list-disc space-y-1 text-sm">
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
                        <p className="mb-2 text-muted-foreground text-sm">
                            Simplifies logistics for travelers and minimizes errors in expense tracking
                        </p>
                        <ul className="list-inside list-disc space-y-1 text-sm">
                            <li>Book flights, hotels and ground transport based on preferences and policies</li>
                            <li>Integrates with your tools</li>
                            <li>Automates expense reports and reimbursements</li>
                            <li>Provides Travel insights and Analytics</li>
                        </ul>
                    </>
                );
            case "Smart Task Management":
                return (
                    <>
                        <p className="mb-2 text-muted-foreground text-sm">
                            Enhances project oversight and integrates with tools for seamless delegation
                        </p>
                        <ul className="list-inside list-disc space-y-1 text-sm">
                            <li>Converts emails into actionable tasks</li>
                            <li>Tracks KPIs and milestones across tools</li>
                            <li>Automates multi-step workflows such as onboarding and approvals</li>
                            <li>Centralises insights across platforms</li>
                        </ul>
                    </>
                );
            case "Meal Coordination":
            case "Meal Planning":
                return (
                    <>
                        <p className="mb-2 text-muted-foreground text-sm">
                            Streamlines team events and supports hybrid/remote coordination
                        </p>
                        <ul className="list-inside list-disc space-y-1 text-sm">
                            <li>Gathers dietary preferences and restrictions</li>
                            <li>Manages order coordination, budget split and reconciliations</li>
                            <li>Suggests approved vendors near meeting locations</li>
                            <li>Saves meal preferences for future use</li>
                            <li>Shares Meal Planning Analytics</li>
                        </ul>
                    </>
                );
            default:
                return <p className="text-muted-foreground text-sm">{f.description}</p>;
        }
    };

    return (
        <div
            aria-labelledby={titleId}
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center"
            role="dialog"
        >
            {/* Backdrop is a semantic button so it's keyboard accessible */}
            <button
                aria-label="Close dialog"
                className="absolute inset-0 bg-black/50"
                onClick={onClose}
                type="button"
            />

            <div className="relative z-10 mx-4 w-full max-w-2xl rounded-lg bg-background p-6 shadow-xl">
                <div className="flex items-start justify-between">
                    <h2 className="font-semibold text-foreground text-lg" id={titleId}>
                        {feature.title}
                    </h2>

                    <button
                        aria-label="Close feature details"
                        className="ml-4 rounded bg-transparent p-2 text-muted-foreground transition hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        onClick={onClose}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                onClose();
                            }
                        }}
                        ref={closeRef}
                        type="button"
                    >
                        ×
                    </button>
                </div>

                <div className="mt-4">{renderDetail(feature)}</div>
            </div>
        </div>
    );
};

// ----------------------
// CARD COMPONENT
// ----------------------
function FeatureCard({
    feature,
    index,
    hoveredId,
    setHoveredId,
    onLearnMore,
}: {
    feature: FeatureItem;
    index: number;
    hoveredId: number | null;
    setHoveredId: (id: number | null) => void;
    onLearnMore: (feature: FeatureItem) => void;
}) {
    const Icon = feature.icon;
    const isHovered = hoveredId === feature.id;

    // extracted handlers (fix inline functions in JSX)
    const handleMouseEnter = () => setHoveredId(feature.id);
    const handleMouseLeave = () => setHoveredId(null);

    const handleLearnMoreClick = () => onLearnMore(feature);
    const handleLearnMoreKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onLearnMore(feature);
        }
    };

    return (
        <motion.div
            animate={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.95 }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            transition={{
                duration: CARD_TRANSITION_DURATION,
                delay: index * CARD_DELAY_STEP,
            }}
        >
            <Card className="h-full overflow-hidden border border-border/40 bg-card/50 shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-border/80 hover:bg-card/70 hover:shadow-xl">
                <div className="relative flex min-h-32 items-center justify-center overflow-hidden bg-gray-100 p-4">
                    <motion.div
                        className="relative z-10"
                        transition={{ type: "spring", stiffness: 300, damping: 10 }}
                        whileHover={{ scale: ICON_HOVER_SCALE, rotate: ICON_HOVER_ROTATE }}
                    >
                        <Icon className={`${ICON_SIZE} ${feature.accentColor} relative z-10`} strokeWidth={1.2} />
                    </motion.div>
                </div>

                <div className="flex h-full flex-col justify-between p-4">
                    {/* TITLE */}
                    <motion.div
                        animate={{ opacity: isHovered ? 0 : 1 }}
                        initial={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                    >
                        <h3 className="font-bold text-foreground text-xl">{feature.title}</h3>
                    </motion.div>

                    {/* DESCRIPTION + CTA */}
                    <motion.div
                        animate={{
                            opacity: isHovered ? 1 : 0,
                            y: isHovered ? 0 : DESCRIPTION_Y_OFFSET,
                        }}
                        initial={{ opacity: 0, y: DESCRIPTION_Y_OFFSET }}
                        transition={{ duration: 0.3 }}
                    >
                        <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>

                        <motion.button
                            className="font-semibold text-primary text-sm transition-colors hover:text-primary/80"
                            onClick={handleLearnMoreClick}
                            onKeyDown={handleLearnMoreKeyDown}
                            type="button"
                            whileHover={{ x: 5 }}
                        >
                            Learn more →
                        </motion.button>
                    </motion.div>
                </div>
            </Card>
        </motion.div>
    );
}

// ----------------------
// MAIN FEATURE SECTION
// ----------------------
export function Features() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);
    const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(null);

    const handleLearnMore = (feature: FeatureItem) => {
        setSelectedFeature(feature);
    };

    return (
        <section className={`relative w-full overflow-hidden ${SECTION_PADDING}`}>
            <div className="container relative px-4 md:px-6">
                <div className="flex flex-col items-center gap-3 text-center">
                    <Container animation="fadeDown" className="mb-6" delay={0.3}>
                        <SectionBadge title="Feature Benefits" />
                    </Container>
                </div>

                <div className="mx-auto max-w-6xl">
                    <div className="mx-auto max-w-2xl space-y-6 text-center">
                        <h1 className="font-semibold text-4xl lg:text-5xl">Feature Benefits</h1>
                        <p className="text-base text-muted-foreground">
                            Smarter tools, sharper decisions — your essential AI-powered features at a glance.
                        </p>
                    </div>

                    {/* GRID */}
                    <main className="relative mt-6 flex w-full items-center justify-center overflow-hidden p-4">
                        <motion.div
                            animate={{ opacity: 1 }}
                            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                            initial={{ opacity: 0 }}
                            transition={{ duration: CARD_TRANSITION_DURATION }}
                        >
                            {features.map((feature, index) => (
                                <FeatureCard
                                    feature={feature}
                                    hoveredId={hoveredId}
                                    index={index}
                                    key={feature.id}
                                    onLearnMore={handleLearnMore}
                                    setHoveredId={setHoveredId}
                                />
                            ))}
                        </motion.div>
                    </main>
                </div>
            </div>

            {selectedFeature && <FeatureModal feature={selectedFeature} onClose={() => setSelectedFeature(null)} />}
        </section>
    );
}
