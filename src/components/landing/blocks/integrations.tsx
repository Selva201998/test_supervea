"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import React from "react";

import Container from "@/components/common/container";
import PageTitle from "@/components/common/page-title";
import { INTEGRATION_MESSAGES } from "@/components/data/integration-messages";
import HubSpot from "@/components/icons/hubspot";
import JIRA from "@/components/icons/jira";
import Outlook from "@/components/icons/outlook";
import BarChart3 from "@/components/icons/power-bi";
import Shopify from "@/components/icons/shopify";
import Slack from "@/components/icons/slack";
import Users from "@/components/icons/workday";
import { Button } from "@/components/ui/button";
import CircularMotion from "@/components/ui/circular-motion";
import SectionBadge from "./section-badge";

// Constants omitted for brevity (same as your original)

type OrbitItemType = {
    id: number;
    key: string;
    icon: React.ReactNode;
    label: string;
    platforms: string;
};

const orbitItems: OrbitItemType[] = [
    {
        id: 1,
        key: "HubSpot",
        icon: <HubSpot />,
        label: "CRM",
        platforms: "Pipedrive, HubSpot, Salesforce, Attio",
    },
    {
        id: 2,
        key: "Shopify",
        icon: <Shopify />,
        label: "E-Commerce",
        platforms: "Shopify",
    },
    {
        id: 3,
        key: "PowerBI",
        icon: <BarChart3 />,
        label: "Accounting & BI",
        platforms: "QuickBooks, Xero, Power BI, Tableau",
    },
    {
        id: 4,
        key: "Workday",
        icon: <Users />,
        label: "ERP & Workforce",
        platforms: "Workday, Ramp",
    },
    {
        id: 5,
        key: "Slack",
        icon: <Slack />,
        label: "Communication",
        platforms: "Slack, Microsoft Teams",
    },
    {
        id: 6,
        key: "OutlookCalendar",
        icon: <Outlook />,
        label: "Email & Calendar",
        platforms: "Gmail, Office 365, Zoho Mail",
    },
    {
        id: 7,
        key: "Jira",
        icon: <JIRA />,
        label: "Collaboration",
        platforms: "ClickUp, Notion, JIRA, Trello",
    },
];

type IntegrationModalProps = {
    open: boolean;
    onClose: () => void;
    title: string | null;
    content: string[] | null;
};

function IntegrationModal({ open, onClose, title, content }: IntegrationModalProps) {
    if (!open) {
        return null;
    }

    return (
        <div
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
            role="dialog"
        >
            <button aria-label="Close modal" className="absolute inset-0" onClick={onClose} type="button" />
            <motion.div
                animate={{ opacity: 1, scale: 1 }}
                className="relative w-full max-w-sm rounded-xl bg-background p-5 shadow-lg"
                initial={{ opacity: 0, scale: 0.9 }}
            >
                <h2 className="mb-3 font-semibold text-foreground text-lg">{title}</h2>
                <p style={{ whiteSpace: "pre-wrap" }}>{content}</p>
            </motion.div>
        </div>
    );
}

export function Integrations() {
    const router = useRouter();
    const DEFAULT_RADIUS = 260;
    const ORBIT_SPEED_DEFAULT = 0.02;
    const [radius, setRadius] = React.useState(DEFAULT_RADIUS);
    const [paused, setPaused] = React.useState(false);
    const [modalOpen, setModalOpen] = React.useState(false);
    const [modalTitle, setModalTitle] = React.useState<string | null>(null);
    const [modalContent, setModalContent] = React.useState<string[] | null>(null);
    const [hoveredId, setHoveredId] = React.useState<number | null>(null);

    React.useEffect(() => {
        setPaused(modalOpen || hoveredId !== null);
    }, [modalOpen, hoveredId]);

    React.useEffect(() => {
        const handleResize = () => setRadius(DEFAULT_RADIUS); // simplified for demo
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <section className="relative w-full py-3 lg:py-6">
            <div className="container relative px-4 md:px-6">
                <div className="mb-8 flex flex-col items-center gap-3 text-center">
                    <Container animation="fadeDown" className="mb-4" delay={0.3}>
                        <SectionBadge title="Integrations" />
                    </Container>
                    <PageTitle title="Integrate with your Favorite Tools" />
                    <p className="mt-2 text-base text-muted-foreground">
                        Connect seamlessly with popular platforms and services to enhance your workflow.
                    </p>
                </div>

                {/* Orbit Section */}
                <div className="relative mt-8 min-h-[420px] md:min-h-[520px] lg:min-h-[620px]">
                    <motion.div
                        className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 z-30 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                    >
                        <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-3 shadow-lg sm:h-56 sm:w-56 md:h-64 md:w-64">
                            <h3 className="mb-2 text-center font-bold text-base text-foreground sm:text-lg md:text-2xl">
                                Tools
                            </h3>
                            <p className="mb-3 text-center text-[10px] text-muted-foreground sm:text-sm">
                                Connect your favorite tools to enhance your workflow.
                            </p>
                            <Button onClick={() => router.push("/integration-details")} size="xs" type="button">
                                View More
                            </Button>
                        </div>
                    </motion.div>

                    {/* Orbit motion */}
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 z-20 flex items-center justify-center sm:h-56 sm:w-56 md:h-64 md:w-64 lg:h-72 lg:w-72">
                        <CircularMotion radius={radius} speed={paused ? 0 : ORBIT_SPEED_DEFAULT}>
                            {orbitItems.map((item) => (
                                <motion.button
                                    className="pointer-events-auto flex cursor-pointer flex-col items-center justify-center gap-1 p-2 hover:bg-primary/5 hover:ring-2 hover:ring-primary/70 hover:ring-offset-2 focus:outline-none sm:p-3"
                                    key={item.id}
                                    onClick={() => {
                                        setModalTitle(item.label);
                                        setModalContent(INTEGRATION_MESSAGES[item.key]);
                                        setModalOpen(true);
                                    }}
                                    onMouseEnter={() => setHoveredId(item.id)}
                                    onMouseLeave={() => setHoveredId(null)}
                                    type="button"
                                >
                                    <motion.div
                                        className={`flex h-12 w-12 items-center justify-center rounded-lg shadow-sm sm:h-14 sm:w-14 md:h-16 md:w-16 ${
                                            hoveredId === item.id
                                                ? "bg-primary/20 ring-2 ring-primary/60"
                                                : "bg-primary/10"
                                        }`}
                                    >
                                        {item.icon}
                                    </motion.div>

                                    <div className="text-center">
                                        <span className="block whitespace-nowrap font-bold text-foreground text-xs sm:text-sm">
                                            {item.label}
                                        </span>
                                        <p className="hidden max-w-[80px] text-[10px] text-muted-foreground sm:block">
                                            {item.platforms}
                                        </p>
                                    </div>
                                </motion.button>
                            ))}
                        </CircularMotion>
                    </div>
                </div>
            </div>

            <IntegrationModal
                content={modalContent}
                onClose={() => setModalOpen(false)}
                open={modalOpen}
                title={modalTitle}
            />
        </section>
    );
}
