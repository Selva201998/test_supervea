import LogoCloud from "@/components/landing/blocks/logo-cloud";
import HeroSection from "@/components/platform/blocks/hero";
import KeyBenifits from "@/components/platform/blocks/key-benifits";

const BENEFITS = [
    {
        icon: "Network",
        title: "Effortless Initiative Orchestration",
        description: "Orchestrates complex, multi-stakeholder initiatives without dropping threads or losing momentum.",
    },
    {
        icon: "Activity",
        title: "Real-Time Executive Visibility",
        description: "Provides real-time visibility across executive priorities, progress, and silent blockers.",
    },
    {
        icon: "Bot",
        title: "Automated Coordination",
        description: "Automates routine coordination tasks so you can stay focused on strategic problem-solving.",
    },
    {
        icon: "Expand",
        title: "Scaled Leadership Capacity",
        description: "Expands your ability to support the C-suite and drive mission-critical projects at scale.",
    },
    {
        icon: "GitBranch",
        title: "Structured Communication Workflows",
        description: "Turns fragmented communications into structured, trackable workflows that keep everyone aligned.",
    },
    {
        icon: "BrainCircuit",
        title: "Second Brain for Context Switching",
        description:
            "Acts as your second brain—preserving context and helping you switch seamlessly between initiatives .",
    },
];

const CONTENT = {
    badgeTitle: "For Chief of Staff",
    title: "Lead Strategy And Operations",
    subtitle: "Strategy first, operations handled",
    description:
        "You sit at the centre of every initiative, priority and decision. Supervea handles the context-switching and coordination overhead , so you stay focused on alignment, execution and the work that moves the whole organisation forward.",
};

const ChiefOfStaffPage = () => (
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

export default ChiefOfStaffPage;
