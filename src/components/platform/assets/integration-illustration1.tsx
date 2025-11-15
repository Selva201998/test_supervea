"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import Gmail from "@/components/icons/gmail";
import JIRA from "@/components/icons/jira";
import Slack from "@/components/icons/slack";
import { Tick } from "@/components/icons/tick";
import { Button } from "@/components/ui/button";

export default function IntegrationIllustration1() {
    return (
        <section>
            <div className="py-8 dark:bg-background">
                <div className="mx-auto max-w-5xl px-6">
                    <div
                        className="mx-auto max-w-md px-6 [mask-image:radial-gradient(ellipse_100%_100%_at_50%_0%,#000_70%,transparent_100%)]"
                        style={{
                            maskImage: "radial-gradient(ellipse 100% 100% at 50% 0%, #000 70%, transparent 100%)",
                        }}
                    >
                        <div className="rounded-xl border bg-background px-6 pt-3 pb-12 shadow-xl dark:bg-muted/50">
                            <Integration
                                description="The AI model that powers Slack application."
                                icon={<Slack />}
                                name="Slack"
                            />
                            <Integration
                                description="The AI model that powers Jira application."
                                icon={<JIRA />}
                                name="Jira"
                            />
                            <Integration
                                description="The AI model that powers Gmail application."
                                icon={<Gmail />}
                                name="Gmail"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

const Integration = ({ icon, name, description }: { icon: React.ReactNode; name: string; description: string }) => {
    const [clicked, setClicked] = useState(false);
    return (
        <div className="flex items-center gap-3 border-b border-dashed py-3 last:border-b-0">
            <div className="flex size-12 items-center justify-center rounded-lg border border-foreground/5 bg-muted p-2">
                {icon}
            </div>
            <div className="space-y-0.5">
                <h3 className="font-medium text-sm">{name}</h3>
                <p className="line-clamp-1 text-muted-foreground text-sm">{description}</p>
            </div>

            <Button
                aria-label="Add integration"
                onClick={() => setClicked(!clicked)}
                size="icon"
                variant={clicked ? "ghost" : "outline"}
            >
                {clicked ? <Tick className="size-4" /> : <Plus className="size-4" />}
            </Button>
        </div>
    );
};
