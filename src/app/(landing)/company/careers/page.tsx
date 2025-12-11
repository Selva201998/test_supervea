"use client";

import { useRef } from "react";

import Container from "@/components/common/container";
import HeroSection from "@/components/landing/careers/blocks/hero";
import JobsSection from "@/components/landing/careers/blocks/jobs";
import ProductNucleusSection from "@/components/landing/careers/blocks/product-nucleus";
import ProductsSection from "@/components/landing/careers/blocks/products";
import QuoteSection from "@/components/landing/careers/blocks/quote";
import TestimonialsSection from "@/components/landing/careers/blocks/testimonials";
import WhyJoinUsSection from "@/components/landing/careers/blocks/why-join-us";

const SCROLL_OFFSET = 70;

const CareersPage = () => {
    const openRolesSectionRef = useRef<null | HTMLElement>(null);
    const scrollToSection = () => {
        // openRolesSectionRef.current?.scrollIntoView({ behavior: "smooth" });
        if (!openRolesSectionRef.current) {
            return;
        }

        const top = openRolesSectionRef.current.getBoundingClientRect().top + window.scrollY;

        window.scrollTo({
            top: top - SCROLL_OFFSET,
            behavior: "smooth",
        });
    };

    return (
        <main>
            <Container animation="fadeUp" delay={0.8}>
                <HeroSection />
            </Container>
            <Container animation="fadeUp" delay={0.8}>
                <QuoteSection scrollToOpenRoles={scrollToSection} />
            </Container>
            <Container animation="fadeUp" delay={0.8}>
                <TestimonialsSection />
            </Container>
            <Container animation="fadeUp" delay={1}>
                <ProductNucleusSection />
            </Container>
            <Container animation="fadeUp" delay={1}>
                <ProductsSection />
            </Container>
            <Container animation="fadeUp" delay={1.2}>
                <WhyJoinUsSection />
            </Container>
            <JobsSection ref={openRolesSectionRef} />
        </main>
    );
};

export default CareersPage;
