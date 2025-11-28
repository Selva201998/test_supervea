import Container from "@/components/common/container";
import ContactFormBlock from "@/components/landing/contact/blocks/contact-form-block";
import ContactHeroBlock from "@/components/landing/contact/blocks/contact-hero";
import ContactSupportBlock from "@/components/landing/contact/blocks/contact-support-block";

export default function ContactPage() {
    return (
        <main>
            <Container animation="blurIn" delay={1}>
                <ContactHeroBlock />
            </Container>
            <Container animation="blurIn" delay={2}>
                <ContactFormBlock />
            </Container>
            <Container animation="blurIn" delay={3}>
                <ContactSupportBlock />
            </Container>
        </main>
    );
}
