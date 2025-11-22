import Container from "@/components/common/container";
import ContactCard from "@/components/landing/contact/contact-card";
import ContactForm from "@/components/landing/contact/contact-form";

export default function ContactPage() {
    return (
        <section className="py-8">
            <div className="mx-auto max-w-4xl px-4 lg:px-0">
                <h1 className="my-8 text-center font-semibold text-4xl lg:text-5xl">Help us route your inquiry</h1>
                <div className="grid divide-y border md:grid-cols-2 md:gap-4 md:divide-x md:divide-y-0">
                    <Container animation="fadeUp" delay={1}>
                        <ContactCard email="hello@supervea.com" phoneNo="+1 000 000 0000" title="Collaborate" />
                    </Container>
                    <Container animation="fadeUp" delay={2}>
                        <ContactCard email="sales@supervea.com" phoneNo="+1 000 000 0000" title="Sales" />
                    </Container>
                </div>
                <div className="h-3 border-x bg-[repeating-linear-gradient(-45deg,#dbdbdb,#dbdbdb_1px,transparent_1px,transparent_6px)]" />
                <Container animation="blurIn" delay={3}>
                    <ContactForm />
                </Container>
            </div>
        </section>
    );
}
