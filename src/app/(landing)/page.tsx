import FAQ from "@/components/landing/blocks/faq";
import Hero from "@/components/landing/blocks/hero";
import Integrations from "@/components/landing/blocks/integrations";
import LogoCloud from "@/components/landing/blocks/logo-cloud";
import Testimonials from "@/components/landing/blocks/testimonials";
import WaitlistSignup from "@/components/landing/blocks/waitlist";
import { CTA } from "@/components/ui/call-to-action";

export default function Home() {
    return (
        <main className="w-full">
            <Hero />
            <LogoCloud />
            <Integrations />
            <FAQ />
            <Testimonials />
            <CTA />
            <WaitlistSignup />
        </main>
    );
}
