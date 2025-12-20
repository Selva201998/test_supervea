"use client";

import Calendly from "@/components/icons/calendly";
import Gmail from "@/components/icons/gmail";
import GoogleCalendar from "@/components/icons/google-calendar";
import HubSpot from "@/components/icons/hubspot";
import JIRA from "@/components/icons/jira";
import Salesforce from "@/components/icons/salesforce";
import Supervea from "@/components/icons/supervea";
import { cn } from "@/lib/utils";

export default function IntegrationIllustration3() {
    return (
        <section>
            <div className="py-8 md:py-8">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="relative mx-auto w-fit">
                        <div
                            className="absolute inset-0 z-1 bg-radial from-transparent to-75% to-red"
                            role="presentation"
                        />
                        <div className="mx-auto mb-2 flex w-fit justify-center gap-2">
                            <IntegrationCard>
                                <HubSpot />
                            </IntegrationCard>
                            <IntegrationCard>
                                <Gmail />
                            </IntegrationCard>
                        </div>
                        <div className="mx-auto my-2 flex w-fit justify-center gap-2">
                            <IntegrationCard>
                                <GoogleCalendar />
                            </IntegrationCard>
                            <IntegrationCard
                                borderClassName="shadow-black-950/10 shadow-xl border-black/25 dark:border-white/25"
                                className="dark:bg-white/10"
                            >
                                <Supervea />
                            </IntegrationCard>
                            <IntegrationCard>
                                <Salesforce />
                            </IntegrationCard>
                        </div>

                        <div className="mx-auto flex w-fit justify-center gap-2">
                            <IntegrationCard>
                                <JIRA />
                            </IntegrationCard>

                            <IntegrationCard>
                                <Calendly />
                            </IntegrationCard>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

const IntegrationCard = ({
    children,
    className,
    borderClassName,
}: {
    children: React.ReactNode;
    className?: string;
    borderClassName?: string;
}) => {
    return (
        <div className={cn("relative flex size-20 rounded-xl bg-background dark:bg-transparent", className)}>
            <div
                className={cn(
                    "absolute inset-0 rounded-xl border border-black/20 dark:border-white/25",
                    borderClassName
                )}
                role="presentation"
            />
            <div className="relative z-2 m-auto size-fit *:size-8">{children}</div>
        </div>
    );
};
