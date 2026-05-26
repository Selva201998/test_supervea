import Container from "@/components/common/container";
import ContactFormBlock from "@/components/landing/contact/blocks/contact-form-block";
import ContactHeroBlock from "@/components/landing/contact/blocks/contact-hero";
import ContactSupportBlock from "@/components/landing/contact/blocks/contact-support-block";

export default function ContactPage() {
    return (
        <main>
            <Container animation="blurIn" delay={0.2}>
                <ContactHeroBlock />
            </Container>
            <Container animation="blurIn" delay={0.3}>
                <ContactFormBlock />
            </Container>
            <Container animation="blurIn" delay={0.4}>
                <ContactSupportBlock />
            </Container>
        </main>
    );
}
