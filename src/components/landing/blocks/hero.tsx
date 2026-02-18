"use client";
import { ArrowRight } from "lucide-react";
import type { Variants } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { Button } from "@/components/ui/button";
import { TextEffect } from "@/components/ui/text-effect";
import TextTyping from "@/components/ui/text-typing";
import { useLoginModal } from "@/context/login-modal-context";
import AppShowcase from "@/components/Animation/page";

const SUPERVEA_ADVANTAGES = [
  "Unify your tools. Reclaim 3+ hours of your time.",
  "Work without switching tabs.",
  "Control your entire workflow from a single workspace.",
  "Sync every task, tool and team effortlessly.",
  "Get instant AI insights for faster, smarter decisions.",
];

const transitionVariants = {
  item: {
    hidden: { opacity: 0, filter: "blur(12px)", y: 12 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { type: "spring", bounce: 0.3, duration: 1.5 },
    },
  },
};

export default function HeroSection() {
  const scrollToWaitlistAction = () => {
    document
      .getElementById("WaitlistSignup")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const { openSignup } = useLoginModal();

  return (
    <main className="mask-t-from-90% overflow-hidden relative">
      {/* Existing Background Gradients */}
      <div
        aria-hidden
        className="absolute inset-0 isolate hidden opacity-65 contain-strict lg:block -z-20"
      >
        <div className="-translate-y-87.5 -rotate-45 absolute top-0 left-0 h-320 w-140 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
      </div>

      <MaxWidthWrapper className="border-r border-l pt-4 pb-12 lg:pt-12 lg:pb-32">
        <section className="flex flex-col items-center text-center">
          {/* 1. THE BADGE - Clean, No Focus, Dot-to-Arrow Style */}
          <AnimatedGroup
            variants={transitionVariants as Variants}
            className="flex w-full justify-center"
          >
            <Link
              className="group mx-auto mb-6 flex w-fit items-center rounded-full border border-black/5 bg-transparent p-1 pl-4 pr-1 transition-all hover:bg-black/[0.02]"
              href="#link"
            >
              <span className="text-foreground text-xs md:text-sm  tracking-tight">
                AI Virtual Executive Assistant
              </span>

              {/* Minimal vertical separator */}
              <div className="h-3 w-[1px] bg-black/10" />

              {/* Simplified Icon: Minimalist circle with Arrow */}
              <div className="ml-2 size-6 flex items-center justify-center rounded-full bg-black/5 transition-all duration-300 group-hover:bg-black group-hover:text-white">
                <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
              </div>
            </Link>
          </AnimatedGroup>

          {/* 2. HEADLINE */}
          <TextEffect
            as="h1"
            className="mx-auto max-w-5xl text-balance font-bold text-6xl md:text-8xl lg:text-[7rem] tracking-tighter leading-[0.9] text-foreground"
            preset="fade-in-blur"
            speedSegment={0.3}
          >
            Turn Complexity into Clarity.
          </TextEffect>

          <div className="mx-auto mt-8 max-w-4xl flex flex-col items-center gap-4">
            <p className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-muted-foreground/80">
              Enterprise-Grade AI Virtual Executive Assistant
            </p>

            <p className="font-mono text-xl font-medium tracking-tight text-muted-foreground/90">
              Streamlining task management, strategic planning, and intelligent
              co-ordination, so you can focus on high-impact work.
            </p>
          </div>

          <Container animation="blurIn" delay={1}>
            <TextTyping
              className="font-mono mt-6 min-h-[24px] tracking-tight font-sans text-muted-foreground"
              cursorCharacter="|"
              cursorClassName="text-gray-500"
              pauseDuration={1500}
              showCursor={true}
              text={SUPERVEA_ADVANTAGES}
              typingSpeed={50}
            />
          </Container>

          {/* 5. BUTTONS (Restored with your original animation logic but fixed alignment) */}
          <AnimatedGroup
            className="mt-12 flex flex-row items-center justify-center gap-6"
            variants={
              {
                container: {
                  visible: {
                    transition: { staggerChildren: 0.05, delayChildren: 0.75 },
                  },
                },
                ...transitionVariants,
              } as Variants
            }
          >
            <div className="rounded-[calc(var(--radius-xl)+0.125rem)] border bg-foreground/10 p-0.5">
              <Button
                onClick={openSignup}
                size="lg"
                className="h-12 rounded-xl px-8 text-base font-semibold"
              >
                Get Started
              </Button>
            </div>

            <Button
              onClick={scrollToWaitlistAction}
              variant="ghost"
              size="lg"
              className="h-12 rounded-xl px-8 text-base font-medium transition-colors hover:bg-muted-foreground/10"
            >
              Join the Waitlist
            </Button>
          </AnimatedGroup>

          {/* <div className="mt-20 w-full border-t border-black/5 pt-20">
            <AppShowcase />
          </div> */}
          <AppShowcase />
        </section>
      </MaxWidthWrapper>
    </main>
  );
}
