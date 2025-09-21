import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import Container from "../common/container";
import { MaxWidthWrapper } from "../common/max-width-wrapper";
import SectionBadge from "../landing/blocks/section-badge";

function CTA() {
    return (
        <MaxWidthWrapper className="w-full py-8 lg:py-14">
            <Container animation="blurIn" className="" delay={0.3}>
                <div className="flex flex-col items-center gap-8 rounded-md bg-muted p-4 text-center lg:p-14">
                    <div>
                        <SectionBadge title="Get started" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="max-w-xl font-regular text-3xl tracking-tighter md:text-5xl">
                            Try our platform today!
                        </h3>
                        <p className="max-w-xl text-base text-muted-foreground leading-relaxed tracking-tight">
                            Running your business shouldn't feel like a full-time struggle. Leave behind slow, manual
                            processes and embrace tools that save time, reduce stress, and help you grow faster.
                        </p>
                    </div>
                    <div className="flex flex-row gap-4">
                        <Button className="gap-4" variant="outline">
                            Jump on a call <PhoneCall className="h-4 w-4" />
                        </Button>
                        <Button className="gap-4">
                            Sign up here <MoveRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </Container>
        </MaxWidthWrapper>
    );
}

export { CTA };
