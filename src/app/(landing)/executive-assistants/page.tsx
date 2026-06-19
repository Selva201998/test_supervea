import LogoCloud from "@/components/landing/blocks/logo-cloud";
import HeroSection from "@/components/platform/blocks/hero";
import KeyBenifits from "@/components/platform/blocks/key-benifits";

// import Temp from "@/components/icons/temp";

const BENEFITS = [
    {
        icon: "Globe",
        title: "Effortless Coordination",
        description: "Automatically handles multi-region scheduling, emails, and approvals without confusion.",
    },
    {
        icon: "Lightbulb",
        title: "More Time to Think",
        description: "Frees up space for big-picture strategy instead of constant operational tasks.",
    },
    {
        icon: "Timer",
        title: "Faster, Better Decisions",
        description: "Gives you the clarity and context needed to make smarter decisions, faster.",
    },
    {
        icon: "MoveUpRight",
        title: "No Strategic Bottlenecks",
        description: "Removes friction so high-impact work moves forward without delays.",
    },
    {
        icon: "Gauge",
        title: "Extra Capacity On Demand",
        description: "Expands your bandwidth and supports your workload when things get heavy.",
    },
    {
        icon: "PiggyBank",
        title: "Zero Added Cost",
        description: "Supports your operations and scale without additional overhead or expenses.",
    },
];

const CONTENT = {
    badgeTitle: "For Executive Assistants",
    title: "Amplify Your Strategic Impact",
    subtitle: "Your Strategic Edge, Powered by AI",
    description:
        "Stop losing hours to scheduling, inbox triage and travel logistics. Supervea handles the repeat work so you stay focused on what only you can do , building relationships, supporting leadership and driving real impact.",
};
const ExecutivesPage = () => {
    return (
        <main className="w-full">
            <HeroSection
                badgeTitle={CONTENT.badgeTitle}
                description={CONTENT.description}
                subtitle={CONTENT.subtitle}
                title={CONTENT.title}
            />
            <LogoCloud />
            {/* <div style={{
        maskImage: "linear-gradient(#000 50%,transparent)",
        width: "100%",

      }}>
        <div style={{width: "50%", margin: "auto"}}>
          <Temp />
        </div>
      </div> */}
            <KeyBenifits BENEFITS={BENEFITS} />
        </main>
    );
};

export default ExecutivesPage;
