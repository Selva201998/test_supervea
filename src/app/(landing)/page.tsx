import ModalAutoOpen from "@/app/(auth)/modal-auto-open";
import Features from "@/app/features/page";
import FAQ from "@/components/landing/blocks/faq";
import Hero from "@/components/landing/blocks/hero";
import HowSuperveaWorks from "@/components/landing/blocks/how-supervea-works";
import { Integrations } from "@/components/landing/blocks/integrations";
import LogoCloud from "@/components/landing/blocks/logo-cloud";
// import Products from "@/components/landing/blocks/products";
import Testimonials from "@/components/landing/blocks/testimonials";
import WaitlistSignup from "@/components/landing/blocks/waitlist";
import Login from "@/components/landing/login/login";
// import Signup from "@/components/landing/signup/signup";
import { CTA } from "@/components/ui/call-to-action";

export default function Home() {
    return (
        <main className="w-full">
            <ModalAutoOpen />
            <Login />
            <Hero />
            <section className="border-t border-b">
                <LogoCloud />
            </section>
            <section className="border-b">
                <HowSuperveaWorks />
            </section>
            {/* <section className="border-b">
                <Products />
            </section> */}
            <section className="border-b">
                <Features />
            </section>
            <section className="border-b">
                <Integrations />
            </section>
            {/* <Signup /> */}
            {/* <section className="border-b">
        <Pricing />
      </section> */}
            <section className="border-b">
                <Testimonials />
            </section>
            <section className="border-b">
                <FAQ />
            </section>
            <section className="border-b">
                <CTA />
                <WaitlistSignup />
            </section>
        </main>
    );
}
