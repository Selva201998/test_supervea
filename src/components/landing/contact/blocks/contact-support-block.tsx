import Link from "next/link";
import Container from "@/components/common/container";
import { ChevronRightIcon } from "@/components/icons/lucide-chevron-right";

const ContactSupportBlock = () => {
    return (
        <section className="border-b">
            <div className="mx-auto grid max-w-4xl divide-y border-r border-l md:grid-cols-2 md:gap-4 md:divide-x md:divide-y-0">
                <Container animation="fadeUp" className="flex items-center justify-center p-8" delay={1}>
                    <Link className="flex items-center text-neutral-500 hover:text-black" href="/">
                        <p>Contact Support</p>
                        <ChevronRightIcon className="ml-4" height={18} width={18} />
                    </Link>
                </Container>
                <Container animation="fadeUp" className="flex items-center justify-center p-8" delay={2}>
                    <Link className="flex items-center text-neutral-500 hover:text-black" href="/">
                        <p>Contact Sales</p>
                        <ChevronRightIcon className="ml-4" height={18} width={18} />
                    </Link>
                </Container>
            </div>
        </section>
    );
};

export default ContactSupportBlock;
