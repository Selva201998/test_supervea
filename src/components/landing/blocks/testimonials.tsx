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
        text: "This ERP revolutionized our operations, streamlining finance and inventory. The cloud-based platform keeps us productive remotely.",
        image: "https://randomuser.me/api/portraits/women/1.jpg",
        name: "Briana Patton",
        role: "Operations Manager",
    },
    {
        text: "Implementing this ERP was smooth and quick. The customizable, user-friendly interface made team training effortless.",
        image: "https://randomuser.me/api/portraits/men/2.jpg",
        name: "Bilal Ahmed",
        role: "IT Manager",
    },
    {
        text: "The support team is exceptional, guiding us through setup and providing ongoing assistance, ensuring our satisfaction.",
        image: "https://randomuser.me/api/portraits/women/3.jpg",
        name: "Saman Malik",
        role: "Customer Support Lead",
    },
    {
        text: "This ERP's seamless integration enhanced our business operations and efficiency. Highly recommend for its intuitive interface.",
        image: "https://randomuser.me/api/portraits/men/4.jpg",
        name: "Omar Raza",
        role: "CEO",
    },
    {
        text: "Its robust features and quick support have transformed our workflow, making us significantly more efficient.",
        image: "https://randomuser.me/api/portraits/women/5.jpg",
        name: "Zainab Hussain",
        role: "Project Manager",
    },
    {
        text: "The smooth implementation exceeded expectations. It streamlined processes, improving overall business performance.",
        image: "https://randomuser.me/api/portraits/women/6.jpg",
        name: "Aliza Khan",
        role: "Business Analyst",
    },
    {
        text: "Our business functions improved with a user-friendly design and positive customer feedback.",
        image: "https://randomuser.me/api/portraits/men/7.jpg",
        name: "Farhan Siddiqui",
        role: "Marketing Director",
    },
    {
        text: "They delivered a solution that exceeded expectations, understanding our needs and enhancing our operations.",
        image: "https://randomuser.me/api/portraits/women/8.jpg",
        name: "Sana Sheikh",
        role: "Sales Manager",
    },
    {
        text: "Using this ERP, our online presence and conversions significantly improved, boosting business performance.",
        image: "https://randomuser.me/api/portraits/men/9.jpg",
        name: "Hassan Ali",
        role: "E-commerce Manager",
    },
];

const Testimonials = () => {
    return (
        <section>
            <MaxWidthWrapper className="border-r border-l py-6 lg:py-16">
                <motion.div
                    className="mx-auto flex flex-col items-center justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [ANIMATION_DURATION, 1, ANIMATION_DELAY, 1] }}
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, y: 0 }}
                >
                    <Container animation="fadeDown" className="mb-4" delay={0.3}>
                        <SectionBadge title="Testimonials" />
                    </Container>

                    <PageTitle title="What Our Users Say" />
                    <p className="mt-4 text-center opacity-75">See what our customers have to say about us.</p>
                </motion.div>

                <div className="mx-auto mt-10 grid auto-rows-fr grid-cols-1 items-center gap-2 md:grid-cols-2 lg:grid-cols-2">
                    <Container animation="fadeUp" delay={1}>
                        <TestimonialCard className="" {...testimonials[0]} />
                    </Container>
                    <Container animation="fadeUp" delay={1.4}>
                        <TestimonialCard className="" {...testimonials[1]} />
                    </Container>
                    <Container animation="fadeUp" delay={1.8}>
                        <TestimonialCard className="" {...testimonials[2]} />
                    </Container>
                    <Container animation="fadeUp" delay={2.2}>
                        <TestimonialCard className="" {...testimonials[3]} />
                    </Container>
                </div>
            </MaxWidthWrapper>
        </section>
    );
};

export default Testimonials;

const TestimonialCard = ({
    text,
    image,
    name,
    role,
    className,
}: {
    text: string;
    image: string;
    name: string;
    role: string;
    className?: string;
}) => (
    <Card className="border border-border bg-gradient-to-b from-muted/50 to-background">
        <CardContent>
            <div className={`min-h-16 ${className}`}>
                <p className="mb-4 text-muted-foreground leading-relaxed">"{text}"</p>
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
