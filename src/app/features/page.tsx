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
import { Card } from "@/components/ui/card";
import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import SectionBadge from "@/components/landing/blocks/section-badge";
import { ExpandingArrow } from "@/components/icons/expanding-arrow";
import PageTitle from "@/components/common/page-title";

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
  const getExtendedPoints = (title: string) => {
    switch (title) {
      case "Email Management":
        return [
          "Reduces email overload by summarizing long threads and identifying critical action items instantly.",
          "Prioritizes your inbox based on tone, urgency, and professional context to keep you focused.",
          "Drafts high-quality responses in your specific professional voice, supporting multi-lingual workflows.",
          "Provides deep insights into communication trends and network health within your organization.",
        ];
      case "Travel Planning":
        return [
          "Coordinates flights, hotels, and ground transport based on your specific corporate preferences.",
          "Deeply integrates with your existing calendar and workflow tools to prevent scheduling overlaps.",
          "Automates the entire expense and reimbursement cycle, reducing manual administrative overhead.",
          "Provides real-time travel analytics and cost-saving suggestions for future trips.",
        ];
      case "Smart Task Management":
        return [
          "Automatically converts incoming emails and messages into actionable, tracked project tasks.",
          "Monitors KPIs and project milestones across multiple platforms from a single centralized view.",
          "Deploys automated workflows for repetitive processes like employee onboarding and approvals.",
          "Centralizes insights across all your operational tools to ensure data-driven task delegation.",
        ];
      case "Meal Coordination":
        return [
          "Streamlines team meals and event coordination by collecting dietary preferences and restrictions.",
          "Manages orders, budgets, and reconciliations while suggesting approved vendors by location.",
          "Saves individual preferences for future events to ensure personalized catering.",
          "Provides comprehensive meal planning analytics to optimize spend and reduce waste.",
        ];

      case "Strategic Insights":
        return [
          "Provides smart, data-driven guidance by identifying productivity patterns and time drains.",
          "Highlights top collaborators and key networks to improve organizational synergy.",
          "Offers predictive alerts for risks and bottlenecks before they impact your workflow.",
          "Generates personalized workflow optimization suggestions and tracks productivity metrics over time.",
        ];

      case "Calendar Scheduling":
        return [
          "Optimizes schedules to protect focus time and find optimal meeting slots for all attendees.",
          "Automatically resolves scheduling conflicts with smart alternatives and context-aware planning.",
          "Uses travel and task data to ensure realistic transitions between calendar events.",
          "Delivers detailed analytics on meeting hours and time usage to improve efficiency.",
        ];

      case "Reminder System":
        return [
          "Triggers proactive notifications for deadlines based on your emails, tasks, and documents.",
          "Escalates urgent items using multi-channel alerts to ensure critical tasks are never missed.",
          "Features custom snooze options by priority and links reminders directly to relevant conversations.",
          "Provides completion confirmations to maintain a clear record of finished objectives.",
        ];

      case "Goal Tracking":
        return [
          "Monitors progress toward weekly and monthly objectives by breaking goals into manageable tasks.",
          "Provides visual dashboards and milestone trackers to keep strategic objectives in view.",
          "Generates weekly progress summary reports to align daily tasks with long-term results.",
          "Supports real-time progress updates to ensure team alignment and accountability.",
        ];

      case "Email Management":
        return [
          "Reduces email overload by summarizing long threads and identifying critical action items instantly.",
          "Prioritizes your inbox based on tone, urgency, and professional context to keep you focused.",
          "Drafts high-quality responses in your specific professional voice, supporting multi-lingual workflows.",
          "Provides deep insights into communication trends and network health within your organization.",
        ];
      default:
        return [f.description];
    }
  };

  const points = getExtendedPoints(f.title);

  return (
    <div className="flex flex-col gap-6">
      {points.map((point, i) => (
        <div
          key={i}
          className="group relative pl-4 transition-colors hover:border-primary"
        >
          {/* Subtle vertical accent line instead of a bullet */}
          <div className="absolute left-0 top-0 h-full w-[2px] bg-slate-100 group-hover:bg-blue-500 transition-colors" />
          <p className="text-[14px] leading-relaxed text-slate-600 dark:text-slate-400">
            {point}
          </p>
        </div>
      ))}
    </div>
  );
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
            <h3 className="font-bold text-base text-foreground whitespace-pre-wrap">
              {feature.title}
            </h3>
          </div>
          <p className="relative z-10 mt-1 line-clamp-2 text-muted-foreground font-semibold text-base">
            {feature.description}
          </p>
          <button
            type="button"
            onClick={() => onLearnMore(feature)}
            className="m-0 p-0 flex items-center gap-1 text-primary text-base align-baseline cursor-pointer transition-transform duration-200 hover:scale-110 focus:outline-none"
            aria-label={`View details for ${feature.title}`}
          >
            Learn More
            <ExpandingArrow className="-ml-1 h-4 w-4 text-neutral-700 invisible group-aria-selected:visible sm:group-hover:visible dark:text-white/80" />
          </button>
        </Card>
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
            {/* Using PageTitle component for exact size and style match */}
            <PageTitle title="Smarter Tools, Sharper Decisions" />
          </Container>

          <Container animation="fadeUp" delay={0.4}>
            {/* Matching the p styling: mt-3, center, and opacity-75 */}
            <p className="mt-3 text-center opacity-75 ">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFeature(null)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-50 px-8 py-6 dark:border-slate-900">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {selectedFeature.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedFeature(null)}
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
              >
                <span className="sr-only">Close</span>
                <svg
                  className="h-6 w-6"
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
            <div className="max-h-[60vh] overflow-y-auto px-8 py-8">
              {renderDetail(selectedFeature)}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
