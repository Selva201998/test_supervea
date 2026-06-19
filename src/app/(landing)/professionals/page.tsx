import LogoCloud from "@/components/landing/blocks/logo-cloud";
import HeroSection from "@/components/platform/blocks/hero";
import KeyBenifits from "@/components/platform/blocks/key-benifits";

const BENEFITS = [
    {
        icon: "ListChecks",
        title: "Real-Time Task Flow",
        description: "Organises tasks the moment they come in, keeping your workflow always up to date.",
    },
    {
        icon: "BarChart3",
        title: "Clear KPI Tracking",
        description: "Keeps your KPIs visible, simple, and easy to monitor at a glance.",
    },
    {
        icon: "BellOff",
        title: "Focus Without Noise",
        description: "Reduces distractions so you can stay laser-focused on execution.",
    },
    {
        icon: "Sparkle",
        title: "Smarter Decisions",
        description: "Offers intelligent suggestions to help you decide quickly and confidently.",
    },
    {
        icon: "ShieldCheck",
        title: "Scope Protection",
        description: "Prevents burnout by keeping scope creep under control and expectations aligned.",
    },
    {
        icon: "WalletMinimal",
        title: "Cost-Efficient Support",
        description: "Gives you reliable support and productivity boosts without high expenses.",
    },
];

const CONTENT = {
    badgeTitle: "For Busy Professionals",
    title: "Stay On Top, Without Burning Out",
    subtitle: "Less chaos, More control, Every day",
    description:
        "Supervea keeps you organised, on schedule and ahead of your to-do list , without the overwhelm. Think of it as a smart digital teammate that handles the noise so you can focus on what actually matters.",
};

const ProfessionalsPage = () => (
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

export default ProfessionalsPage;
