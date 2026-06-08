import dynamic from "next/dynamic";
import Features from "@/app/features/page";
import FAQ from "@/components/landing/blocks/faq";
import Hero from "@/components/landing/blocks/hero";
import HowSuperveaWorks from "@/components/landing/blocks/how-supervea-works";
import { Integrations } from "@/components/landing/blocks/integrations";
import LogoCloud from "@/components/landing/blocks/logo-cloud";
import Pricing from "@/components/landing/blocks/pricing";
// import Products from "@/components/landing/blocks/products";
import Testimonials from "@/components/landing/blocks/testimonials";
import WaitlistSignup from "@/components/landing/blocks/waitlist";
// import Signup from "@/components/landing/signup/signup";
import { CTA } from "@/components/ui/call-to-action";

const Login = dynamic(() => import("@/components/landing/login/login"), {});

const ModalAutoOpen = dynamic(() => import("@/app/(auth)/modal-auto-open"), {});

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
