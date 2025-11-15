import LogoCloud from "@/components/landing/blocks/logo-cloud";
import HeroSection from "@/components/platform/blocks/hero";
import KeyBenifits from "@/components/platform/blocks/key-benifits";

const BENEFITS = [
    {
        icon: "Layers",
        title: "Enhanced Productivity",
        description: "Accelerates client work with rapid research, data synthesis, and draft deliverable creation.",
    },
    {
        icon: "MoveRight",
        title: "Streamlined Client Management",
        description: "Manages multi-client scheduling, communications, and follow-ups seamlessly.",
    },
    {
        icon: "Timer",
        title: "Time Savings",
        description: "Reduces non-billable hours spent on administrative and preparatory work.",
    },
    {
        icon: "Brain",
        title: "Intelligent Insights",
        description: "Helps you prepare for client meetings faster with intelligent briefings and agendas.",
    },
    {
        icon: "Workflow",
        title: "Scalable Operations",
        description: "Scales your capabilities to take on more clients or larger projects without overhead.",
    },
    {
        icon: "TrendingUp",
        title: "Strategic Support",
        description: "Provides a strategic sounding board to refine hypotheses and explore new angles.",
    },
];

const CONTENT = {
    badgeTitle: "For Consultants",
    title: "Your Force Multiplier for Client Impact and Growth.",
    subtitle:
        "Supervea empowers consultants to work smarter, not harder — turning every engagement into a high-impact success story. Simplify your workflow and try it for free today.",
    description:
        "As a consultant, your value is your strategic insight, but client administration, research, and report generation can fragment your focus. Our AI-powered virtual executive assistant acts as your dedicated analyst and project coordinator, handling the operational load across your client portfolio. Free up your capacity to deepen client relationships, uncover new insights, and drive measurable outcomes. Elevate your role from managing tasks to leading strategy.",
    bgColor: "#f9feb470",
};

const ConsultantsPage = () => {
    return (
        <main className="w-full">
            <HeroSection
                badgeTitle={CONTENT.badgeTitle}
                bgColor={CONTENT.bgColor}
                description={CONTENT.description}
                subtitle={CONTENT.subtitle}
                title={CONTENT.title}
            />
            <LogoCloud />
            <KeyBenifits BENEFITS={BENEFITS} />
        </main>
    );
};

export default ConsultantsPage;
