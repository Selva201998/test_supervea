"use client";

import {
  Bell,
  Calendar,
  CheckSquare,
  Mail,
  Plane,
  Rocket,
  Target,
  UtensilsCrossed,
} from "lucide-react";
import { motion } from "motion/react";
import type { ComponentType, SVGProps } from "react";
import { useState } from "react";
import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import SectionBadge from "@/components/landing/blocks/section-badge";
import PageTitle from "@/components/common/page-title";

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

const getModalContent = (
  title: string,
): { summary: string; points: string[] } => {
  switch (title) {
    case "Email Management":
      return {
        summary:
          "Reduces email overload and keeps your inbox focused on what matters most.",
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
        summary:
          "Converts communications into actionable tasks across all your platforms.",
        points: [
          "Automatically converts emails and messages into tracked project tasks.",
          "Monitors KPIs and project milestones from a single centralized view.",
          "Deploys automated workflows for repetitive processes like onboarding.",
          "Centralizes insights across all operational tools for data-driven delegation.",
        ],
      };
    case "Meal Coordination":
      return {
        summary:
          "Streamlines team meals and events while managing budgets efficiently.",
        points: [
          "Collects dietary preferences and restrictions for seamless event coordination.",
          "Manages orders, budgets, and reconciliations with approved vendors.",
          "Saves individual preferences for personalized future catering.",
          "Provides meal planning analytics to optimize spend and reduce waste.",
        ],
      };
    case "Strategic Insights":
      return {
        summary:
          "Identifies productivity patterns and highlights key opportunities.",
        points: [
          "Identifies productivity patterns and time drains across your workflow.",
          "Highlights top collaborators and key networks for organizational synergy.",
          "Offers predictive alerts for risks and bottlenecks before they impact you.",
          "Generates personalized optimization suggestions and tracks metrics over time.",
        ],
      };
    case "Calendar Scheduling":
      return {
        summary:
          "Optimizes your schedule to protect focus time and resolve conflicts automatically.",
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
        summary:
          "Keeps strategic objectives visible and teams aligned on progress.",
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
        initial={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: CARD_TRANSITION_DURATION }}
        whileHover={{ scale: 1.02 }}
      >
        <button
          type="button"
          onClick={() => onLearnMore(feature)}
          className="group w-full text-left rounded-xl border border-border/40 bg-card p-5 shadow-sm transition-all duration-200 hover:border-border hover:shadow-md hover:bg-muted/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {/* Icon + Title */}
          <div className="mb-3 flex items-center gap-2.5">
            <div className="inline-flex items-center justify-center rounded-lg bg-muted p-2.5 shrink-0">
              <Icon className="h-5 w-5 text-foreground/70" strokeWidth={1.5} />
            </div>
            <h3 className="text-sm font-semibold text-foreground leading-snug">
              {feature.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {feature.description}
          </p>

          {/* Learn more affordance */}
          <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Learn more
            <svg
              className="h-3 w-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </button>
      </motion.div>
    </Container>
  );
}

export default function Features() {
  const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(
    null,
  );

  return (
    <section id="features">
      <MaxWidthWrapper className="border-r border-l py-6 lg:py-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <Container animation="fadeDown" className="mb-2" delay={0.3}>
            <SectionBadge title="Feature Benefits" />
          </Container>

          <Container animation="fadeUp" delay={0.3}>
            <PageTitle title="Smarter Tools, Sharper Decisions" />
          </Container>

          <Container animation="fadeUp" delay={0.4}>
            <p className="mt-3 text-center opacity-75 text-sm">
              Your essential AI-powered features for enhanced productivity.
            </p>
          </Container>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-10 md:grid-cols-4 lg:grid-cols-4">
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

      {/* Modal */}
      {selectedFeature &&
        (() => {
          const Icon = selectedFeature.icon;
          const { summary, points } = getModalContent(selectedFeature.title);
          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedFeature(null)}
                className="absolute inset-0 bg-black/30 backdrop-blur-sm"
              />

              {/* Modal */}
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.97 }}
                transition={{ type: "spring", damping: 28, stiffness: 320 }}
                className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-950"
              >
                {/* Header */}
                <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl shrink-0">
                      <Icon
                        className="h-10 w-10 text-neutral-500 dark:text-neutral-400"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-foreground leading-tight">
                        {selectedFeature.title}
                      </h2>
                      <p className="mt-0.5 text-sm text-foreground leading-snug">
                        {selectedFeature.description}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedFeature(null)}
                    className="ml-4 shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 transition-colors"
                  >
                    <span className="sr-only">Close</span>
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Content */}
                <div className="px-6 py-5">
                  {summary && (
                    <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                      {summary}
                    </p>
                  )}
                  <ul className="space-y-3">
                    {points.map((point, i) => (
                      <li key={i}>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {point}
                        </p>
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
