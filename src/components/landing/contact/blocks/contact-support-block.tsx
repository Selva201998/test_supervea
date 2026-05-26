import Container from "@/components/common/container";
import ContactCard from "../contact-card";

const ContactSupportBlock = () => {
    return (
        <section className="border-b">
            <div className="mx-auto grid max-w-4xl border-r border-l md:grid-cols-2 md:divide-x">
                <Container animation="fadeUp" delay={0.3}>
                    <ContactCard email="support@supervea.com" title="Contact Support" />
                </Container>
                <Container animation="fadeUp" delay={0.4}>
                    <ContactCard email="support@supervea.com" title="Contact Sales" />
                </Container>
            </div>
        </section>
    );
};

export default ContactSupportBlock;
