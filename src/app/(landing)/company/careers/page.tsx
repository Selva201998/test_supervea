import Container from "@/components/common/container";
import HeroSection from "@/components/landing/careers/blocks/hero";
import JobsSection from "@/components/landing/careers/blocks/jobs";
import TestimonialsSection from "@/components/landing/careers/blocks/testimonials";

const CareersPage = () => {
    return (
        <main>
            <Container animation="fadeUp" delay={0.8}>
                <HeroSection />
            </Container>
            <Container animation="fadeUp" delay={0.8}>
                <TestimonialsSection />
            </Container>
            <JobsSection />
        </main>
    );
};

export default CareersPage;
