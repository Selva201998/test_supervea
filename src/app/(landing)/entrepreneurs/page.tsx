import LogoCloud from "@/components/landing/blocks/logo-cloud";
import HeroSection from "@/components/platform/blocks/hero";
import KeyBenifits from "@/components/platform/blocks/key-benifits";

const BENEFITS = [
    {
        icon: "Layers",
        title: "Multi-Project Management",
        description: "Supports multiple projects at once without confusion or overlap.",
    },
    {
        icon: "MoveRight",
        title: "No Admin Blockers",
        description: "Keeps momentum strong by clearing administrative tasks that slow you down.",
    },
    {
        icon: "Timer",
        title: "Faster Decisions",
        description: "Accelerates decision-making and follow-ups so nothing gets stuck.",
    },
    {
        icon: "Brain",
        title: "Less Mental Load",
        description: "Reduces cognitive overload with cleaner, more streamlined workflows.",
    },
    {
        icon: "Workflow",
        title: "Simplified Operations",
        description: "Cuts through complexity and optimises operations across all your tools.",
    },
    {
        icon: "TrendingUp",
        title: "Scales With You",
        description: "Grows alongside your work without extra costs or overhead.",
    },
];

const CONTENT = {
    badgeTitle: "For Executives",
    title: "Scale Without Limits",
    subtitle: "One AI layer, Every business you run",
    description:
        "Managing multiple ventures shouldn't mean managing more chaos. Supervea handles the analysis, planning and approvals across all your engagements , so you stay focused on growth, not grunt work.",
};

const EntrepreneursPage = () => (
    <main className="w-full">
        <HeroSection
            badgeTitle={CONTENT.badgeTitle}
            description={CONTENT.description}
            subtitle={CONTENT.subtitle}
            title={CONTENT.title}
        />
        <LogoCloud />
        <KeyBenifits BENEFITS={BENEFITS} />
    </main>
);

export default EntrepreneursPage;
