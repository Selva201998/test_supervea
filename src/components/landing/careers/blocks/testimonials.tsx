const testimonials = [
    {
        text: "The culture here is incredibly collaborative. Everyone—from leadership to engineers—works with a sense of ownership and respect.",
        image: "https://randomuser.me/api/portraits/women/1.jpg",
        name: "Aarushi Mehta",
        role: "Founding Engineer",
    },
    {
        text: "The leadership truly invests in people. The learning curve is steep in the best way—you're constantly building meaningful things.",
        image: "https://randomuser.me/api/portraits/men/2.jpg",
        name: "Raghav Verma",
        role: "AI Engineer",
    },
    {
        text: "Work-life balance is taken seriously. Flexible hours and trust from the team make it easy to do great work without burning out.",
        image: "https://randomuser.me/api/portraits/women/3.jpg",
        name: "Nisha Kapoor",
        role: "DevOps Engineer",
    },
    {
        text: "Transparency is one of our strongest values. Everyone knows the vision, the goals, and how their work directly impacts the company.",
        image: "https://randomuser.me/api/portraits/men/4.jpg",
        name: "Arjun Rao",
        role: "CEO",
    },
    {
        text: "Innovation is celebrated here. You're encouraged to experiment, break things, learn fast, and push boundaries every day.",
        image: "https://randomuser.me/api/portraits/women/5.jpg",
        name: "Meera Choudhary",
        role: "AI Engineer",
    },
    {
        text: "Mentorship is a huge part of the culture. Senior engineers genuinely take time to help you grow, and it accelerates your progress.",
        image: "https://randomuser.me/api/portraits/women/6.jpg",
        name: "Sara Banerjee",
        role: "Founding Engineer",
    },
    {
        text: "The perks are genuinely thoughtful—wellness benefits, flexible schedules, and an environment that keeps you energized.",
        image: "https://randomuser.me/api/portraits/men/7.jpg",
        name: "Karan Malhotra",
        role: "DevOps Engineer",
    },
    {
        text: "This is a place where your work is recognized and appreciated. We celebrate wins as a team, and it keeps morale high.",
        image: "https://randomuser.me/api/portraits/women/8.jpg",
        name: "Anaya Singh",
        role: "CFO",
    },
    {
        text: "The pace is fast, but in a way that sharpens your skills. You get autonomy, impact, and the opportunity to solve real problems.",
        image: "https://randomuser.me/api/portraits/men/9.jpg",
        name: "Vikram Nair",
        role: "AI Engineer",
    },
];

import Image from "next/image";
import Container from "@/components/common/container";

const TestimonialsSection = () => {
    return (
        <section className="overflow-hidden border-b bg-background">
            <div className="mx-auto max-w-6xl border-r border-l px-6 py-6 lg:px-10 lg:py-8">
                <p className="mb-6 font-mono text-muted-foreground text-xs uppercase tracking-[0.2em]">
                    From the team
                </p>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <Container animation="fadeUp" delay={0.4}>
                        <TestimonialCard {...testimonials[0]} />
                    </Container>
                    <Container animation="fadeUp" delay={0.6}>
                        <TestimonialCard {...testimonials[1]} />
                    </Container>
                </div>
            </div>
        </section>
    );
};

const TestimonialCard = ({
    text,
    image,
    name,
    role,
}: {
    text: string;
    image: string;
    name: string;
    role: string;
}) => (
    <figure className="flex h-full flex-col justify-between rounded-xl border bg-gradient-to-b from-muted/20 to-background p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm">
        <blockquote>
            <p className="text-foreground leading-relaxed">&ldquo;{text}&rdquo;</p>
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
            <Image alt={name} className="h-10 w-10 rounded-full object-cover" height={40} src={image} width={40} />
            <div>
                <h4 className="font-medium text-foreground text-sm">{name}</h4>
                <p className="text-muted-foreground text-xs">{role}</p>
            </div>
        </figcaption>
    </figure>
);

export default TestimonialsSection;
