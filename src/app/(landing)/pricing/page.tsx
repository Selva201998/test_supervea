import Container from "@/components/common/container";
import PricingHeroSection from "@/components/landing/pricing/blocks/hero";
import PricingTableSection from "@/components/landing/pricing/blocks/pricing-table";
import FAQSection from "@/components/landing/pricing/blocks/faq-section";

const PricingPage = () => {
    return (
        <main>
            <Container animation="blurIn" delay={1}>
                <PricingHeroSection />
            </Container>
            <Container animation="blurIn" delay={2}>
                <PricingTableSection />
            </Container>
            <Container animation="blurIn" delay={3}>
                <FAQSection />
            </Container>
        </main>
    );
};

export default PricingPage;
