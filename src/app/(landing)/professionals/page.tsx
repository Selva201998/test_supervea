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
    title: "Stay Organised And Always Be In Control.",
    subtitle:
        "Supervea provides busy professionals with a tool that enables work-life balance. An AI-copilot that gives useful, affordable help that fixes messiness and keeps you focused. Reclaim your time and try it free now",
    description:
        "Are you too busy on a daily basis? Our AI-powered virtual executive assistant keeps you organised and in control. It saves time on repetitive tasks, helps you to decide faster and reduces your workload. It is like having a strategic advisor and digital teammate in your pocket that offers real time guidance and practical support - anywhere, anytime. Get more done and feel like you are on top of everything.",
    bgColor: "#b4fec970",
};

const ProfessionalsPage = () => {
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

export default ProfessionalsPage;
