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
    title: "Amplify Your Strategic Impact.",
    subtitle: "Focus on What Matters.",
    description:
        "As an executive assistant, you keep things running, but mundane tasks such as travel planning, scheduling or emails can take too much time. Our AI-powered virtual executive assistant eliminates administrative blockers, handling repeat duties so you can spend time on important work, like building relationships and making key decisions. Stay in charge of your day and feel less overwhelmed.",
    bgColor: "#fed3b470",
};

const ExecutivesPage = () => {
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
