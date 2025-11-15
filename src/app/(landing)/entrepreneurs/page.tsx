import LogoCloud from "@/components/landing/blocks/logo-cloud";
import HeroSection from "@/components/platform/blocks/hero";
import KeyBenifits from "@/components/platform/blocks/key-benifits";

const BENEFITS = [
    {
        icon: "Layers",
        title: "Effortlessly Multi-Project",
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
    badgeTitle: "For Fractional Executives and Entrepreneurs",
    title: "A Scale Multiplier That Grows Your Business Faster.",
    subtitle:
        "Supervea is built for modern leaders. It blocks the noise, offers flexible support, and let's you zoom in on strategic priorities like growth and sustainability - Scale without limitations.",
    description:
        "Juggling multiple businesses, projects and teams? Our AI-powered virtual executive assistant takes care of tasks like analysis, planning and approvals for all your engagements. Stay in control without extra costs, make strategic decisions faster and focus on growing your bottom-line. No more getting stuck or missing opportunities, just get more done",
    bgColor: "#b4dbfe70",
};

const EntrepreneursPage = () => {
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

export default EntrepreneursPage;
