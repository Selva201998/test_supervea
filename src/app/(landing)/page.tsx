"use client";
import { useRef } from "react";
import Features from "@/app/features/page";
import FAQ from "@/components/landing/blocks/faq";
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
    const joinWaitListRef = useRef<HTMLDivElement>(null);

    const scrollToWaitlist = () => {
        if (joinWaitListRef.current) {
            joinWaitListRef.current.scrollIntoView({
                behavior: "smooth", // Optional: for smooth scrolling animation
                block: "start", // Optional: aligns the top of the element to the top of the viewport
            });
        }
    };

    return (
        <main className="w-full">
            <Login />
            <Hero scrollToWaitlistAction={scrollToWaitlist} />
            <LogoCloud />
            <Features />
            <Integrations />
            <Signup />
            <Pricing />
            <Testimonials />
            <FAQ />
            <CTA />
            <WaitlistSignup ref={joinWaitListRef} />
        </main>
    );
}
