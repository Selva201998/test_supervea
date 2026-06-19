import { Bell, CheckSquare, Mail, Plane, Target, UtensilsCrossed } from "lucide-react";
import { ArrowTrendingUp } from "@/components/icons/arrow-trending-up";
import { Briefcase } from "@/components/icons/briefcase";
import { BuildingOffice } from "@/components/icons/building-office";
import { Calendar } from "@/components/icons/calender";
import { ChatBubble } from "@/components/icons/chat-bubble";
import { Clock } from "@/components/icons/clock";
import { Globe } from "@/components/icons/globe";
import { InboxStack } from "@/components/icons/inbox-stack";
import { Rocket } from "@/components/icons/rocket";
import { ShieldCheck } from "@/components/icons/shield-check";

export const PLATFORM_LIST = [
    {
        icon: Calendar,
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        title: "For Executive Assistants",
        description: "Simplify how you handle schedules, messages, and tasks.",
        href: "/executive-assistants",
    },
    {
        icon: Briefcase,
        iconClassName: "py-0.5 group-hover:text-[#1E6FD9]",
        title: "For Executives",
        description: "Drive strategy and results without the full-time overhead.",
        href: "/entrepreneurs",
    },
    {
        icon: Clock,
        iconClassName: "py-0.5 group-hover:text-[#2563EB]",
        title: "For Busy Professionals",
        description: "Save time, stay organized, and focus on what matters most.",
        href: "/professionals",
    },
    {
        icon: InboxStack,
        iconClassName: "py-0.5 group-hover:text-[#3B82F6]",
        title: "For Consultants",
        description: "Deliver insights faster and collaborate seamlessly with clients.",
        href: "/consultants",
    },
    {
        icon: Globe,
        iconClassName: "py-0.5 group-hover:text-[#0EA5E9]",
        title: "For Chief of Staff",
        description: "Reclaim your strategic focus.",
        href: "/chief-of-staff",
    },
];

export const SOLUTIONS_LIST = [
    {
        icon: Rocket,
        title: "Workflow Intelligence",
        description: "Your AI workflow assistant for business systems.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "#",
    },
    {
        icon: ChatBubble,
        title: "Workflow Composer",
        description: "Create, manage, and rapidly build tailored workflows.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "#",
    },
    {
        icon: Briefcase,
        title: "Workflows by Role",
        description: "Built for HR, Finance, Sales, Engineering, and more.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "#",
    },
    {
        icon: ShieldCheck,
        title: "Mission-Critical Workflows",
        description: "Governance, guardrails, compliance, and security.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "#",
    },
    {
        icon: CheckSquare,
        title: "AI Engineering Workflows",
        description: "Developer infrastructure, PR automation, deterministic execution.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "#",
    },
    {
        icon: Globe,
        title: "Unified AI Runtime",
        description: "One intelligent layer over all your tools.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "#",
    },
    {
        icon: Bell,
        title: "Managed AI Agents",
        description: "Policy-governed orchestration for your AI workforce.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "#",
    },
    {
        icon: ArrowTrendingUp,
        title: "Optimisation & Insights",
        description: "Performance, metrics, and strategic insights on demand.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "#",
    },
    {
        icon: Target,
        title: "Why Supervea",
        description: "Differentiation, eliminating automation debt and black boxes.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "#",
    },
];

export const COMPANY_LIST = [
    {
        icon: BuildingOffice,
        title: "About",
        href: "/company/about",
        description: "Everything you need to know about Supervea.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
    },
    {
        icon: Briefcase,
        title: "Careers",
        href: "/company/careers",
        description: "Overview of our open positions.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
    },
    {
        icon: ChatBubble,
        title: "Contact",
        href: "/company/contact",
        description: "Get in touch with our team.",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
    },
];

export const FEATURES_LIST = [
    {
        icon: ChatBubble,
        title: "Instant Workflow",
        description: "Describe what you need and Supervea builds the workflow.",
        href: "/features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "large" as const,
        isHero: true,
    },
    {
        icon: CheckSquare,
        title: "Smart Task Management",
        description: "Intelligently prioritizes and organizes your daily tasks",
        href: "#features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "medium" as const,
    },
    {
        icon: Rocket,
        title: "Strategic Insights",
        description: "Provides smart, data-driven guidance efficiently",
        href: "#features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "medium" as const,
    },
    {
        icon: Plane,
        title: "Travel Planning",
        description: "Plans trips and itineraries.",
        href: "#features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: Target,
        title: "Goal Tracking",
        description: "Tracks goals and progress.",
        href: "#features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: Bell,
        title: "Reminder System",
        description: "Deadline reminders.",
        href: "#features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: Calendar,
        title: "Scheduling Management",
        description: "Manages schedules.",
        href: "#features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: UtensilsCrossed,
        title: "Meal Coordination",
        description: "Plans meals.",
        href: "#features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: Mail,
        title: "Email Management",
        description: "Organizes emails.",
        href: "#features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
];
