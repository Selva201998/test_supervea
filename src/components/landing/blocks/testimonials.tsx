"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Container from "@/components/common/container";
import { Card, CardContent } from "@/components/ui/card";
import SectionBadge from "./section-badge";

const ANIMATION_DURATION = 0.16;
const ANIMATION_DELAY = 0.3;

const testimonials = [
    {
        text: "This ERP revolutionized our operations, streamlining finance and inventory. The cloud-based platform keeps us productive, even remotely.",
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
        <section className="relative my-20 bg-background">
            <div className="container z-10 mx-auto">
                <motion.div
                    className="mx-auto flex max-w-[540px] flex-col items-center justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [ANIMATION_DURATION, 1, ANIMATION_DELAY, 1] }}
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, y: 0 }}
                >
                    <div className="flex justify-center">
                        <SectionBadge title="Testimonials" />
                    </div>

                    <h2 className="mt-5 font-bold text-xl tracking-tighter sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                        What our users say
                    </h2>
                    <p className="mt-5 text-center opacity-75">See what our customers have to say about us.</p>
                </motion.div>

                <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 items-start gap-2 md:grid-cols-2 lg:grid-cols-2">
                    <Container animation="fadeUp" className="" delay={1}>
                        <TestimonialCard {...testimonials[0]} />
                    </Container>
                    <Container animation="fadeUp" className="" delay={1.4}>
                        <TestimonialCard {...testimonials[1]} />
                    </Container>
                    <Container animation="fadeUp" className="" delay={1.8}>
                        <TestimonialCard {...testimonials[2]} />
                    </Container>
                    <Container animation="fadeUp" delay={2.2}>
                        <TestimonialCard {...testimonials[3]} />
                    </Container>
                </div>
            </div>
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
    <Card className="mx-2">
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
