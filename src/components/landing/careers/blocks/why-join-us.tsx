import { BadgeCheck, Compass, Lightbulb, Repeat } from "lucide-react";

const BENEFITS = [
    {
        icon: Lightbulb,
        title: "Solve Meaningful Problems",
        description: "Tackle deep challenges in productivity, AI agency and human-computer interaction",
    },
    {
        icon: BadgeCheck,
        title: "Ship with Gravitas",
        description:
            "Build a product that delivers tangible, life-changing value, akin to reclaiming 5+hours a week for our users",
    },
    {
        icon: Compass,
        title: "Mission and Purpose Aligned",
        description:
            "Join a team that values transparent collaboration, relentless impact, and continuous learning from day one",
    },
    {
        icon: Repeat,
        title: "Work on a Product we Use Daily",
        description:
            "We are our own most demanding customers. We feel every improvement and every pain point deeply.",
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
                    Supervea is a company that is passionate about AI and is committed to making AI accessible to
                    everyone. We are a company that is committed to making AI accessible to everyone.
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
