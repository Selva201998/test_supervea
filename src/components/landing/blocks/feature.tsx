"use client";

import { Bell, Calendar, CheckSquare, Mail, Plane, Target, TrendingUp, UtensilsCrossed } from "lucide-react";
import { motion } from "motion/react";
import type { ComponentType, SVGProps } from "react";
import { useState } from "react";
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
        accentColor: "text-emerald-400",
    },
    {
        id: 2,
        title: "Strategic Insights",
        description: "Provides data-driven recommendations for better productivity",
        icon: TrendingUp,
        accentColor: "text-blue-400",
    },
    {
        id: 3,
        title: "Travel Planning",
        description: "Seamlessly coordinates travel arrangements and itineraries",
        icon: Plane,
        accentColor: "text-orange-400",
    },
    {
        id: 4,
        title: "Meal Coordination",
        description: "Manages meal planning and dietary preferences",
        icon: UtensilsCrossed,
        accentColor: "text-pink-400",
    },
    {
        id: 5,
        title: "Email Management",
        description: "Streamlines email workflows and responses",
        icon: Mail,
        accentColor: "text-violet-400",
    },
    {
        id: 6,
        title: "Calendar Scheduling",
        description: "Optimizes meeting schedules and time blocking",
        icon: Calendar,
        accentColor: "text-indigo-400",
    },
    {
        id: 7,
        title: "Reminder System",
        description: "Proactive notifications for important deadlines",
        icon: Bell,
        accentColor: "text-red-400",
    },
    {
        id: 8,
        title: "Goal Tracking",
        description: "Monitors progress towards weekly and monthly objectives",
        icon: Target,
        accentColor: "text-green-400",
    },
];

// ----------------------
// CARD COMPONENT
// ----------------------
function FeatureCard({
    feature,
    index,
    hoveredId,
    setHoveredId,
}: {
    feature: FeatureItem;
    index: number;
    hoveredId: number | null;
    setHoveredId: (id: number | null) => void;
}) {
    const Icon = feature.icon;
    const isHovered = hoveredId === feature.id;

    // extracted handlers (fix inline functions in JSX)
    const handleMouseEnter = () => setHoveredId(feature.id);
    const handleMouseLeave = () => setHoveredId(null);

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
                                    setHoveredId={setHoveredId}
                                />
                            ))}
                        </motion.div>
                    </main>
                </div>
            </div>
        </section>
    );
}
