import type { LucideIcon } from "lucide-react";
import { Anchor, BookOpen, CheckCircle, Lightbulb, Target, Users } from "lucide-react";
import type { Variants } from "motion/react";
import { AnimatedGroup } from "@/components/ui/animated-group";

export const ICON_MAP: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
    Anchor,
    Lightbulb,
    Target,
    CheckCircle,
    BookOpen,
    Users,
};

const VALUES = [
    {
        title: "User-Centric Innovation",
        description: "Designing AI that elevates human performance and clarity",
        icon: "Lightbulb",
    },
    {
        title: "Excellence in Execution",
        description: "Fast, focused, and quality-driven from idea to implementation",
        icon: "CheckCircle",
    },
    {
        title: "Continuous Learning",
        description: "Always iterating, always improving and guided by user feedback",
        icon: "BookOpen",
    },
    {
        title: "Transparent Collaboration",
        description: "Open communication and inclusive problem solving",
        icon: "Users",
    },
    {
        title: "Relentless Impact",
        description: "Building tools that drive real-world outcomes",
        icon: "Target",
    },
    {
        title: "Driven by Purpose",
        description: "We are not just building tools; we are solving meaningful problems",
        icon: "Anchor",
    },
];

const gridItemClass =
    "bg-gradient-to-b from-muted/50 to-background p-6 space-y-2 rounded-md shadow-sm border transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:scale-[1.02]";

function getIconComponent(iconName: string): LucideIcon | null {
    const IconComponent = ICON_MAP[iconName] as LucideIcon | undefined;
    return IconComponent ?? null;
}

const transitionVariants = {
    container: {
        visible: {
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.75,
            },
        },
    },
    item: {
        hidden: {
            opacity: 0,
            filter: "blur(12px)",
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: {
                type: "spring",
                bounce: 0.3,
                duration: 1.5,
            },
        },
    },
};

const Values = () => {
    return (
        <section className="border-b">
            <div className="relative mx-auto max-w-6xl border-r border-l px-6 py-6 lg:px-10 lg:py-8">
                <h2 className="mb-8 font-bold text-3xl lg:text-4xl">What we Value.</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {VALUES.map((benefit) => {
                        const IconComponent = getIconComponent(benefit.icon);
                        return (
                            <AnimatedGroup
                                as="div"
                                className={gridItemClass}
                                key={benefit.title}
                                variants={transitionVariants as Variants}
                            >
                                <div className="flex items-center gap-2">
                                    {IconComponent && <IconComponent className="size-4 text-foreground" />}
                                    <h3 className="font-medium text-foreground text-sm">{benefit.title}</h3>
                                </div>
                                <p className="text-muted-foreground text-sm">{benefit.description}</p>
                            </AnimatedGroup>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Values;
