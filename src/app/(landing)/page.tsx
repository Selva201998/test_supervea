import FAQ from "@/components/landing/blocks/faq";
import { Features } from "@/components/landing/blocks/features";
import Hero from "@/components/landing/blocks/hero";
import { Integrations } from "@/components/landing/blocks/integrations";
import LogoCloud from "@/components/landing/blocks/logo-cloud";
import Pricing from "@/components/landing/blocks/pricing";
import Testimonials from "@/components/landing/blocks/testimonials";
import WaitlistSignup from "@/components/landing/blocks/waitlist";
import Login from "@/components/landing/login/login";
import Signup from "@/components/landing/signup/signup";
import { CTA } from "@/components/ui/call-to-action";

export default function Home() {
    return (
        <main className="w-full">
            <Login />
            <Hero />
            <LogoCloud />
            <Features />
            <Integrations />
            <Signup />
            <Pricing />
            <Testimonials />
            <FAQ />
            <CTA />
            <WaitlistSignup />
        </main>
    );
}
