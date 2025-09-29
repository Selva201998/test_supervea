import FAQ from "@/components/landing/blocks/faq";
import Integrations from "@/components/landing/blocks/integrations";
import Testimonials from "@/components/landing/blocks/testimonials";
import WaitlistSignup from "@/components/landing/blocks/waitlist";
import { CTA } from "@/components/ui/call-to-action";

export default function Home() {
    return (
        <main className="w-full">
            <Integrations />
            <FAQ />
            <Testimonials />
            <CTA />
            <WaitlistSignup />
        </main>
    );
}
