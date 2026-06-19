"use client";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLoginModal } from "@/context/login-modal-context";
import Container from "../common/container";
import { MaxWidthWrapper } from "../common/max-width-wrapper";
import SectionBadge from "../landing/blocks/section-badge";

function CTA() {
    const { openSignup } = useLoginModal();

    return (
        <MaxWidthWrapper className="w-full border-r border-l py-8">
            <Container animation="blurIn" className="" delay={0.3}>
                <div className="flex flex-col items-center gap-8 rounded-md py-8 text-center">
                    <div>
                        <SectionBadge title="Get started" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <h1 className="text-center font-semibold text-4xl lg:text-5xl">Try Supervea Today</h1>
                        <p className="max-w-xl text-base text-muted-foreground leading-relaxed tracking-tight">
                            Transform how work gets done with AI Workflow Intelligence that streamlines execution,
                            automates coordination, and improves operational efficiency across your tools and systems.
                        </p>
                    </div>
                    <div className="flex flex-row gap-4">
                        <div className="group relative w-fit rounded-full bg-gradient-to-b from-neutral-400/30 to-neutral-700/10 p-[1px] shadow-sm transition-shadow hover:shadow-[0_0_20px_-4px_rgba(0,0,0,0.35)]">
                            <Button
                                className="relative h-10 gap-2 rounded-full bg-neutral-950 px-7 font-medium text-[13px] text-white tracking-tight ring-1 ring-white/10 ring-inset transition-colors hover:bg-neutral-800 hover:text-white"
                                disabled
                                onClick={openSignup}
                            >
                                Sign up here <MoveRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </Container>
        </MaxWidthWrapper>
    );
}

export { CTA };
