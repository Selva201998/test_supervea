import { BadgeCheck, Compass, Lightbulb, Repeat } from "lucide-react";

const WhyJoinUsSection = () => {
    return (
        <section className="border-b bg-secondary dark:bg-background">
            <div className="mx-auto max-w-4xl border-r border-b border-l p-8">
                <h1 className="mb-4 text-xl leading-relaxed lg:text-xl">Why Join Us</h1>
                <p className="text-muted-foreground">
                    Supervea is a company that is passionate about AI and is committed to making AI accessible to
                    everyone. We are a company that is committed to making AI accessible to everyone.
                </p>
            </div>
            <div className="mx-auto grid max-w-4xl border-r border-l md:grid-cols-2">
                <div className="border-b p-8 md:border-r">
                    <h2 className="flex items-center gap-2">
                        <Lightbulb size={15} />
                        <span>Solve Meaningful Problems</span>
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        Tackle deep challenges in productivity, AI agency and human-computer interaction
                    </p>
                </div>
                <div className="border-b p-8">
                    <h2 className="flex items-center gap-2">
                        <BadgeCheck size={15} />
                        <span>Ship with Gravitas</span>
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        Build a product that delivers tangible, life-changing value, akin to reclaiming 5+hours a week
                        for our users
                    </p>
                </div>
                <div className="border-b p-8 md:border-r md:border-b-0">
                    <h2 className="flex items-center gap-2">
                        <Compass size={15} />
                        <span>Mission and Purpose Aligned</span>
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        Join a team that values transparent collaboration, relentless impact, and continuous learning
                        from day one
                    </p>
                </div>
                <div className="p-8">
                    <h2 className="flex items-center gap-2">
                        <Repeat size={15} />
                        <span>Work on a Product we Use Daily</span>
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        We are our own most demanding customers. We feel every improvement and every pain point deeply.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default WhyJoinUsSection;
