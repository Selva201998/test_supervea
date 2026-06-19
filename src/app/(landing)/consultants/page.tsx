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
    title: "More Client Impact, Less Admin Weight",
    subtitle: "Your AI analyst and coordinator, always on",
    description:
        "Your value is your insight , not your inbox. Supervea handles research, reporting and coordination across your client portfolio so you can stay focused on strategy, relationships and outcomes that actually grow your business.",
};

const ConsultantsPage = () => (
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

export default ConsultantsPage;
