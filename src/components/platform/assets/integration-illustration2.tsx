"use client";

import JIRA from "@/components/icons/jira";
import Notion from "@/components/icons/notion";
import { OpenAI } from "@/components/icons/openai";
import Ramp from "@/components/icons/ramp";
import Slack from "@/components/icons/slack";
import Supervea from "@/components/icons/supervea";
import Workday from "@/components/icons/workday";
import { cn } from "@/lib/utils";

export default function IntegrationIllustration2() {
    return (
        <section>
            <div style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
                <div style={{ margin: "0 auto", maxWidth: "64rem", paddingLeft: "1.5rem", paddingRight: "1.5rem" }}>
                    <div
                        style={{
                            margin: "0 auto",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            aspectRatio: "16 / 10",
                            maxWidth: "22rem",
                            position: "relative",
                        }}
                    >
                        {/* Outer Spinning Ring */}
                        <div
                            role="presentation"
                            style={{
                                position: "absolute",
                                inset: 0,
                                zIndex: 10,
                                aspectRatio: "1 / 1",
                                borderRadius: "9999px",
                                borderTop: "1px solid rgba(0,0,0,0.05)",
                                background: "linear-gradient(to bottom, rgba(163,230,53,0.15), transparent 25%)",
                                opacity: 0,
                                transitionDuration: "3.5s",
                                animation: "spin 3s linear infinite",
                            }}
                        />

                        {/* Second Ring */}
                        <div
                            role="presentation"
                            style={{
                                position: "absolute",
                                inset: "4rem",
                                zIndex: 10,
                                aspectRatio: "1/1",
                                transform: "scale(0.9)",
                                borderRadius: "9999px",
                                borderTop: "1px solid rgba(0,0,0,0.05)",
                                background: "linear-gradient(to bottom, rgba(59,130,246,0.15), transparent 25%)",
                                opacity: 0,
                                transitionDuration: "3.5s",
                                animation: "spin 3s linear infinite",
                            }}
                        />

                        {/* Middle Ring Icons */}
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                aspectRatio: "1/1",
                                borderRadius: "9999px",
                                borderTop: "1px solid #ccc",
                                background: "linear-gradient(to bottom, rgba(120,120,120,0.15), transparent 25%)",
                            }}
                        >
                            <IntegrationCard className="-translate-x-1/6 -translate-y-1/4 absolute top-1/4 left-0">
                                <Workday />
                            </IntegrationCard>
                            <IntegrationCard className="-translate-y-1/2 absolute top-0">
                                <Notion />
                            </IntegrationCard>
                            <IntegrationCard className="-translate-y-1/4 absolute top-1/4 right-0 translate-x-1/6">
                                <JIRA />
                            </IntegrationCard>
                        </div>

                        {/* Inner Ring Icons */}
                        <div
                            style={{
                                position: "absolute",
                                inset: "4rem",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                aspectRatio: "1/1",
                                transform: "scale(0.9)",
                                borderRadius: "9999px",
                                borderTop: "1px solid rgba(0,0,0,0.2)",
                                background: "linear-gradient(to bottom, rgba(120,120,120,0.15), transparent 25%)",
                            }}
                        >
                            <IntegrationCard className="-translate-y-1/2 absolute top-0">
                                <Ramp />
                            </IntegrationCard>
                            <IntegrationCard className="-translate-x-1/4 -translate-y-1/4 absolute top-1/4 left-0">
                                <Slack />
                            </IntegrationCard>
                            <IntegrationCard className="-translate-y-1/4 absolute top-1/4 right-0 translate-x-1/4">
                                <OpenAI />
                            </IntegrationCard>
                        </div>

                        {/* Center Icon */}
                        <div
                            style={{
                                position: "absolute",
                                insetInline: 0,
                                bottom: 0,
                                marginInline: "auto",
                                marginBlock: "0.5rem",
                                display: "flex",
                                justifyContent: "center",
                                gap: "0.5rem",
                                width: "fit-content",
                            }}
                        >
                            <div
                                style={{
                                    position: "relative",
                                    zIndex: 20,
                                    borderRadius: "9999px",
                                    border: "1px solid #ccc",
                                    background: "#eee",
                                    padding: "0.25rem",
                                }}
                            >
                                <IntegrationCard
                                    className="size-16 border-black/20 shadow-black-950/10 shadow-xl dark:border-white/25 dark:bg-background dark:shadow-white/15"
                                    isCenter={true}
                                >
                                    <Supervea />
                                </IntegrationCard>
                            </div>
                        </div>
                    </div>

                    {/* Text Section */}
                    <div
                        style={{
                            position: "relative",
                            zIndex: 20,
                            margin: "0 auto",
                            marginTop: "1rem",
                            maxWidth: "32rem",
                            textAlign: "center",
                            background: "linear-gradient(to top, #fff 55%, transparent)",
                        }}
                    >
                        <h2 style={{ fontSize: "1rem", fontWeight: 600 }}>Integrate with your favorite tools</h2>

                        <p style={{ color: "#777" }}>Connect seamlessly with popular platforms and services.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

const IntegrationCard = ({
    children,
    className,
    isCenter = false,
}: {
    children: React.ReactNode;
    className?: string;
    position?: "left-top" | "left-middle" | "left-bottom" | "right-top" | "right-middle" | "right-bottom";
    isCenter?: boolean;
}) => {
    return (
        <div
            className={cn(
                "relative z-30 flex size-12 rounded-full border bg-white shadow-black/5 shadow-sm dark:bg-white/5 dark:backdrop-blur-md",
                className
            )}
        >
            <div className={cn("m-auto size-fit *:size-5", isCenter && "*:size-8")}>{children}</div>
        </div>
    );
};
