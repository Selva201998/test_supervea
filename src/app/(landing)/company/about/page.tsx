import Badge from "@/components/common/badge";
import Container from "@/components/common/container";
import Hero from "@/components/landing/about/blocks/hero";
import Story from "@/components/landing/about/blocks/story";
import Team from "@/components/landing/about/blocks/team";
import Values from "@/components/landing/about/blocks/values";
import VisionMission from "@/components/landing/about/blocks/vision-mission";

const AboutPage = () => {
    return (
        <main>
            <Container animation="blurIn">
                <Badge badgeTitle={"About Us"} className="mt-8" />
            </Container>

            <Container animation="fadeUp" delay={0.8}>
                <Hero />
            </Container>

            <Container animation="fadeUp" delay={0.8}>
                <VisionMission />
            </Container>

            <Container animation="fadeUp" delay={0.8}>
                <Values />
            </Container>

            <Container animation="fadeUp" delay={0.8}>
                <Story />
            </Container>

            <Container animation="fadeUp" delay={0.8}>
                <Team />
            </Container>
        </main>
    );
};

export default AboutPage;
