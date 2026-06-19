"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import PageTitle from "@/components/common/page-title";
import { Card, CardContent } from "@/components/ui/card";
import SectionBadge from "./section-badge";

const ANIMATION_DURATION = 0.16;
const ANIMATION_DELAY = 0.3;

const testimonials = [
    {
        topic: "Email Management",
        text: "Before using Supervea, my inbox was honestly overwhelming. Now it sorts things for me, so I can see what actually needs my attention first. The daily summary helps a lot, and the reply suggestions save me time when I'm busy. I still check everything, but it definitely makes my day easier.",
        image: "https://randomuser.me/api/portraits/women/1.jpg",
        name: "Lisa Paton",
        role: "Head of Customer Success",
    },
    {
        topic: "Task Management",
        text: "I used to lose track of action points in long email threads all the time. Now they're picked up automatically and turned into tasks, which has made a big difference. It's much easier to keep everyone on the same page, and I don't have to keep reminding people as much.",
        image: "https://randomuser.me/api/portraits/men/2.jpg",
        name: "Daniel Mensah",
        role: "Project Manager",
    },
    {
        topic: "Calendar Management",
        text: "Scheduling meetings used to take up a big part of my day, especially with all the back and forth. Now I get suggested times that actually work, and most of the details are already filled in. Supervea saved me a lot of time and made things feel a lot less hectic.",
        image: "https://randomuser.me/api/portraits/women/3.jpg",
        name: "Elena Petrova",
        role: "Executive Assistant",
    },
    {
        topic: "Goals Management",
        text: "Before Supervea, keeping track of goals across teams was quite scattered. Now everything is in one place, so it's easier to see what's moving and what's not. I check in less often, but I have a much clearer picture of where things stand.",
        image: "https://randomuser.me/api/portraits/men/4.jpg",
        name: "Marcus Lee",
        role: "VP of Strategy",
    },
];

const Testimonials = () => (
    <section>
        <MaxWidthWrapper className="border-r border-l py-6 lg:py-16">
            <motion.div
                className="mx-auto flex flex-col items-center justify-center"
                initial={{ opacity: 0, y: 20 }}
                transition={{
                    duration: 0.8,
                    delay: 0.1,
                    ease: [ANIMATION_DURATION, 1, ANIMATION_DELAY, 1],
                }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
            >
                <Container animation="fadeDown" className="mb-4" delay={0.3}>
                    <SectionBadge title="Testimonials" />
                </Container>

                <PageTitle title="What Our Users Say" />
                <p className="mt-4 text-center opacity-75">See what our customers have to say about us.</p>
            </motion.div>

            <div className="mx-auto mt-10 grid auto-rows-fr grid-cols-1 items-stretch gap-2 md:grid-cols-2 lg:grid-cols-2">
                <Container animation="fadeUp" className="h-full" delay={1}>
                    <TestimonialCard className="h-full" {...testimonials[0]} />
                </Container>
                <Container animation="fadeUp" className="h-full" delay={1.4}>
                    <TestimonialCard className="h-full" {...testimonials[1]} />
                </Container>
                <Container animation="fadeUp" className="h-full" delay={1.8}>
                    <TestimonialCard className="h-full" {...testimonials[2]} />
                </Container>
                <Container animation="fadeUp" className="h-full" delay={2.2}>
                    <TestimonialCard className="h-full" {...testimonials[3]} />
                </Container>
            </div>
        </MaxWidthWrapper>
    </section>
);

export default Testimonials;

const TestimonialCard = ({
    topic,
    text,
    image,
    name,
    role,
    className,
}: {
    topic: string;
    text: string;
    image: string;
    name: string;
    role: string;
    className?: string;
}) => (
    <Card className="h-full border border-border bg-gradient-to-b from-muted/50 to-background">
        <CardContent className="h-full">
            <div className={`flex h-full flex-col justify-between ${className}`}>
                <div>
                    <h5 className="mb-2 font-semibold text-primary text-sm">{topic}</h5>
                    <p className="mb-4 text-muted-foreground leading-relaxed">"{text}"</p>
                </div>
                <div className="flex items-center gap-3">
                    <Image alt={name} className="h-10 w-10 rounded-full" height={40} src={image} width={40} />
                    <div>
                        <h4 className="font-medium text-sm">{name}</h4>
                        <p className="text-muted-foreground text-xs">{role}</p>
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
);
