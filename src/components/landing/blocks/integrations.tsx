import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import Gmail from "@/components/icons/gmail";
import GoogleCalendar from "@/components/icons/google-calendar";
import JIRA from "@/components/icons/jira";
import Notion from "@/components/icons/notion";
import Salesforce from "@/components/icons/salesforce";
import Slack from "@/components/icons/slack";
import { BorderBeam } from "@/components/ui/border-beam";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import SectionBadge from "./section-badge";

const CARD_ANIMATION_DELAY_MS = 100;

export default function Integrations() {
    return (
        <MaxWidthWrapper className="py-6 lg:py-16">
            <div className="flex flex-col items-center gap-3 text-center">
                <Container animation="fadeDown" className="mb-6" delay={0.3}>
                    <SectionBadge title="Integrations" />
                </Container>
            </div>

            <Container animation="blurIn" className="" delay={0.3}>
                <div className="mx-auto max-w-5xl px-6">
                    <div className="text-center">
                        <h2 className="text-balance font-semibold text-2xl md:text-4xl">
                            Integrate with your favorite tools
                        </h2>
                        <p className="mt-3 text-md text-muted-foreground">
                            Connect seamlessly with popular platforms and services to enhance your workflow.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <IntegrationCard
                            description="Seamlessly integrate with Gmail to manage your emails and communication workflow."
                            index={0}
                            title="Gmail"
                        >
                            <Gmail />
                        </IntegrationCard>

                        <IntegrationCard
                            description="Connect with Google Calendar to sync events, meetings, and schedule management."
                            index={1}
                            title="Google Calendar"
                        >
                            <GoogleCalendar />
                        </IntegrationCard>

                        <IntegrationCard
                            description="Integrate with Notion to organize your notes, documents, and project management."
                            index={2}
                            title="Notion"
                        >
                            <Notion />
                        </IntegrationCard>

                        <IntegrationCard
                            description="Connect with JIRA to track issues, bugs, and project management workflows."
                            index={3}
                            title="JIRA"
                        >
                            <JIRA />
                        </IntegrationCard>

                        <IntegrationCard
                            description="Integrate with Slack to enhance team communication and collaboration."
                            index={4}
                            title="Slack"
                        >
                            <Slack />
                        </IntegrationCard>

                        <IntegrationCard
                            description="Connect with Salesforce to manage your sales and customer relationship management."
                            index={5}
                            title="Salesforce"
                        >
                            <Salesforce />
                        </IntegrationCard>
                    </div>
                </div>
            </Container>
        </MaxWidthWrapper>
    );
}

const IntegrationCard = ({
    title,
    description,
    children,
    index,
}: {
    title: string;
    description: string;
    children: React.ReactNode;
    index: number;
    link?: string;
}) => {
    return (
        <Card
            className={cn(
                "group relative overflow-hidden p-6 transition-all duration-200 ease-out",
                "hover:shadow-sm",
                "border-border/30 hover:border-border/80",
                "bg-card transition duration-500 hover:bg-muted/50 hover:duration-200",
                "cursor-pointer",
                "fade-in slide-in-from-bottom-4 animate-in",
                "fill-mode-both duration-500"
            )}
            style={{
                animationDelay: `${index * CARD_ANIMATION_DELAY_MS}ms`,
            }}
        >
            {/* Content */}
            <div className="relative z-10">
                <div className="relative mb-6">
                    <div className="transition-transform duration-200 *:size-10 group-hover:scale-105">{children}</div>
                </div>

                <div className="space-y-2">
                    <h3 className="font-semibold text-md transition-colors duration-200 group-hover:text-foreground/90">
                        {title}
                    </h3>
                    <p className="line-clamp-2 text-muted-foreground text-sm transition-colors duration-200 group-hover:text-foreground/70">
                        {description}
                    </p>
                </div>
            </div>
            <BorderBeam borderWidth={1} colorFrom="#e5e5e5" colorTo="#f5f5f5" duration={8} size={100} />
        </Card>
    );
};
