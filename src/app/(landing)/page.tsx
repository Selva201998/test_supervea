import FAQ from "@/components/landing/blocks/faq";
import Hero from "@/components/landing/blocks/hero";
import { Integrations } from "@/components/landing/blocks/integrations";
import LogoCloud from "@/components/landing/blocks/logo-cloud";
import Login from "@/components/landing/login/login";
import Pricing from "@/components/landing/blocks/pricing";
import Testimonials from "@/components/landing/blocks/testimonials";
import WaitlistSignup from "@/components/landing/blocks/waitlist";
import { CTA } from "@/components/ui/call-to-action";
import Signup from "@/components/landing/signup/signup";

export default function Home() {
  return (
    <main className="w-full">
      <Login />
      <Hero />
      <LogoCloud />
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
