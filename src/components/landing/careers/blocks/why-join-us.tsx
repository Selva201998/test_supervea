import { BadgeCheck, Compass, Lightbulb, Repeat } from "lucide-react";

const BENEFITS = [
    {
        icon: Lightbulb,
        title: "Solve Meaningful Problems",
        description:
            "Work on deep challenges spanning workflow intelligence, AI systems, operational orchestration, governance, and human computer interaction. Build systems that improve how people and organisations operate every day.",
    },
    {
        icon: BadgeCheck,
        title: "Build With Impact",
        description:
            "Create products that deliver measurable value by helping users reduce operational complexity, reclaim time, and execute more effectively. We care deeply about building systems that genuinely improve the way people work.",
    },
    {
        icon: Compass,
        title: "Mission and Purpose Aligned",
        description:
            "Join a team that values thoughtful execution, transparency, ownership, continuous learning, and long term thinking. We believe meaningful innovation happens through focused collaboration and relentless improvement.",
    },
    {
        icon: Repeat,
        title: "Build Products We Use Ourselves",
        description:
            "We are deeply connected to the problems we are solving. We use Supervea daily and experience every improvement, workflow, and operational challenge firsthand. This keeps us grounded in building practical systems that solve real world problems.",
    },
];

const WhyJoinUsSection = () => {
    return (
        <section className="border-b bg-secondary dark:bg-background">
            <div className="mx-auto max-w-6xl border-r border-l px-6 py-6 lg:px-10 lg:py-8">
                <p className="mb-3 font-mono text-muted-foreground text-xs uppercase tracking-[0.2em]">
                    Why we’re hiring
                </p>
                <h2 className="font-semibold text-2xl tracking-tight lg:text-3xl">Why Join Us</h2>
                <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
                    We are building for everyone who has ever felt buried beneath operational complexity and thought
                    there must be a better way to work. If that resonates with you, you will feel at home here. Come
                    build the future of intelligent work with us.
                </p>
                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {BENEFITS.map(({ icon: Icon, title, description }) => (
                        <div
                            className="rounded-xl border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm"
                            key={title}
                        >
                            <div className="flex items-center gap-2 text-foreground">
                                <Icon size={16} />
                                <h3 className="font-medium text-sm">{title}</h3>
                            </div>
                            <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyJoinUsSection;
