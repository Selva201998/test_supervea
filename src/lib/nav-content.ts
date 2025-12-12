import { ArrowTrendingUp } from "@/components/icons/arrow-trending-up";
import { Briefcase } from "@/components/icons/briefcase";
import { BuildingOffice } from "@/components/icons/building-office";
import { Calendar } from "@/components/icons/calender";
import { ChatBubble } from "@/components/icons/chat-bubble";
import { Clock } from "@/components/icons/clock";
import { Globe } from "@/components/icons/globe";
import { InboxStack } from "@/components/icons/inbox-stack";
import { Magic } from "@/components/icons/magic";
import { Rocket } from "@/components/icons/rocket";
import { ShieldCheck } from "@/components/icons/shield-check";
import { UserGroup } from "@/components/icons/user-group";
import { Mail,
  UtensilsCrossed,
} from "lucide-react";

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
        iconClassName:
            "py-0.5 [&_.snake]:transition-colors group-hover:[&_.snake1]:text-[#3776ab] group-hover:[&_.snake2]:text-[#ffd343]",
        title: "For Fractional Executives",
        description: "Drive strategy and results without the full-time overhead.",
        href: "/entrepreneurs",
    },
    {
        icon: Clock,
        iconClassName:
            "py-[3px] grayscale brightness-150 transition-[filter] group-hover:grayscale-0 group-hover:brightness-100",
        title: "For Busy Professionals",
        description: "Save time, stay organized, and focus on what matters most.",
        href: "/professionals",
    },
    {
        icon: InboxStack,
        iconClassName:
            "py-[3px] grayscale brightness-150 transition-[filter] group-hover:grayscale-0 group-hover:brightness-100",
        title: "For Consultants",
        description: "Deliver insights faster and collaborate seamlessly with clients.",
        href: "/consultants",
    },
    {
        icon: Globe,
        iconClassName:
            "py-[3px] grayscale brightness-150 transition-[filter] group-hover:grayscale-0 group-hover:brightness-100",
        title: "For Chief of Staff",
        description: "Reclaim your strategic focus.",
        href: "/chief-of-staff",
    },
];

export const CUSTOMER_LIST = [
    {
        icon: ArrowTrendingUp,
        title: "Scale-ups",
        description: "Supervea for Scale-ups",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "/",
    },
    {
        icon: Globe,
        title: "Mid Market",
        description: "Supervea for Mid Market",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "/",
    },
    {
        icon: ShieldCheck,
        title: "Enterprise",
        description: "Supervea for Enterprise",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        href: "/",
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
        title: "AI Chat Assistant",
        description: "Intelligent daily support for everyone on your team.",
        href: "/features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "large" as const,
        isHero: true,
    },
    {
        icon: Magic,
        title: "Smart Task Management",
        description: "Intelligently prioritizes and organizes your daily tasks.",
        href: "/features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "medium" as const,
    },
    {
        icon: Rocket,
        title: "Strategic Insights",
        description: "Provides smart, data-driven guidance efficiently.",
        href: "/features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "medium" as const,
    },
    {
        icon: ShieldCheck,
        title: "Travel Planning",
        description: "Seamlessly coordinates travel arrangements and itineraries.",
        href: "/features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "medium" as const,
    },
    {
        icon: UserGroup,
        title: "Goal Tracking",
        description: "Monitors progress towards weekly and monthly objectives.",
        href: "/features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: InboxStack,
        title: "Reminder System",
        description: "Proactive notifications for important deadlines.",
        href: "/features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: Calendar,
        title: "Scheduling Management",
        description: "Optimizes meeting schedules and time blocks.",
        href: "/features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: UtensilsCrossed,
        title: "Meal Coordination",
        description: "Manages meal planning and dietary preferences.",
        href: "/features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    },
    {
        icon: Mail,
        title: "Email Management",
        description: "Streamlines email workflows and responses.",
        href: "/features",
        iconClassName: "py-0.5 group-hover:text-[#3178C6]",
        size: "small" as const,
    }
];
