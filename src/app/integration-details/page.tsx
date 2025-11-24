"use client";

import {
    AtSign,
    Box,
    CheckSquare,
    CreditCard,
    Database,
    FileText,
    Layers,
    ShoppingCart,
    Users,
    Zap,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type React from "react";

// Constants (avoiding magic numbers)
const ICON_SIZE = "h-6 w-6";
const CARD_PADDING = "p-4";
const GAP_SIZE = "gap-4";
const BORDER_STYLE = "border border-border/50";
const FADE_DURATION = 0.45;
const INITIAL_OPACITY = 0;
const INITIAL_Y = 6;
const FINAL_Y = 0;

// Safe no-op logger (replaces console.log)
// Avoid empty block-statement lint: return void explicitly.
const debug = (..._args: unknown[]): void => {
    // Intentionally no-op for debug builds
    return;
};

type Integration = {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
};

type IntegrationGroup = {
    title: string;
    items: Integration[];
};

const INTEGRATIONS: IntegrationGroup[] = [
    {
        title: "CRM Integration",
        items: [
            {
                id: "pipedrive",
                name: "Pipedrive",
                description:
                    "Streamlines deal tracking, automates task reminders and boosts closing rates by syncing Pipedrive with Supervea.",
                icon: <Zap className={ICON_SIZE} />,
            },
            {
                id: "hubspot",
                name: "HubSpot",
                description:
                    "Align sales and productivity by unifying HubSpot CRM data with Supervea for smarter workflows and faster follow-ups.",
                icon: <Users className={ICON_SIZE} />,
            },
            {
                id: "salesforce",
                name: "Salesforce",
                description:
                    "Maximise enterprise efficiency through connected workflows, task insights and real-time Salesforce updates.",
                icon: <Database className={ICON_SIZE} />,
            },
            {
                id: "attio",
                name: "Attio",
                description:
                    "Unlock modern relationship management by centralizing contacts and automating personalized communication at scale.",
                icon: <AtSign className={ICON_SIZE} />,
            },
            {
                id: "monday",
                name: "Monday.com",
                description:
                    "Enhance pipeline visibility by connecting Monday CRM with Supervea, transforming updates into actionable workflows.",
                icon: <Layers className={ICON_SIZE} />,
            },
            {
                id: "zoho",
                name: "Zoho CRM",
                description:
                    "Gain affordable, data-driven sales insights by integrating Zoho CRM with Supervea and accelerating deal cycles.",
                icon: <CheckSquare className={ICON_SIZE} />,
            },
        ],
    },
    {
        title: "E-Commerce Integration",
        items: [
            {
                id: "shopify",
                name: "Shopify",
                description:
                    "Unlock revenue insights, automate store performance reports and receive predictive recommendations.",
                icon: <ShoppingCart className={ICON_SIZE} />,
            },
        ],
    },
    {
        title: "Accounting & BI Integration",
        items: [
            {
                id: "quickbooks",
                name: "QuickBooks",
                description:
                    "Automate expense tracking and reporting for real-time financial oversight and smarter decisions.",
                icon: <CreditCard className={ICON_SIZE} />,
            },
            {
                id: "xero",
                name: "Xero",
                description:
                    "Simplify accounting workflows and enhance cash flow visibility by eliminating repetitive reconciliation tasks.",
                icon: <FileText className={ICON_SIZE} />,
            },
            {
                id: "powerbi",
                name: "Power BI",
                description: "Transform raw data into actionable insights for smarter executive decisions instantly.",
                icon: <Box className={ICON_SIZE} />,
            },
            {
                id: "tableau",
                name: "Tableau",
                description:
                    "Maximise data storytelling by enabling real-time analytics alongside task and productivity insights.",
                icon: <Layers className={ICON_SIZE} />,
            },
        ],
    },
    {
        title: "ERP & Workforce Integration",
        items: [
            {
                id: "erp",
                name: "ERP (generic)",
                description:
                    "Boost enterprise productivity by syncing and centralizing workforce data and automating operational reporting.",
                icon: <Database className={ICON_SIZE} />,
            },
            {
                id: "workday",
                name: "Workday",
                description:
                    "Improve HR efficiency with seamless workforce planning, payroll oversight and people analytics at scale.",
                icon: <Users className={ICON_SIZE} />,
            },
            {
                id: "ramp",
                name: "Ramp",
                description:
                    "Control spend smarter by surfacing financial insights, transaction alerts and ROI-driven recommendations.",
                icon: <CreditCard className={ICON_SIZE} />,
            },
        ],
    },
];

export default function IntegrationDetailsPage() {
    const router = useRouter();

    // Handlers extracted (avoiding inline JSX functions)
    const handleBack = () => router.back();
    const handleCardKey = (id: string) => (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
            debug(`open ${id}`);
        }
    };

    const handleCardClick = (id: string) => () => {
        debug(`open integration ${id}`);
    };

    return (
        <main className="min-h-screen bg-background px-6 py-12 sm:px-8 lg:px-16">
            <div className="mx-auto max-w-7xl">
                {/* HEADER */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="font-bold text-2xl">Integrations</h1>
                        <p className="text-muted-foreground text-sm">
                            Connect Supervea to the tools you already use. Click any item for details.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            className="rounded-md border border-border/50 bg-background px-3 py-2 text-sm shadow-sm hover:shadow-md"
                            href="/"
                        >
                            Back to Home
                        </Link>

                        <button
                            className="rounded-md bg-primary px-3 py-2 text-sm text-white shadow-sm hover:opacity-95"
                            onClick={handleBack}
                            type="button"
                        >
                            Go Back
                        </button>
                    </div>
                </div>

                {/* GROUP LIST */}
                <div className="space-y-10">
                    {INTEGRATIONS.map((group) => (
                        <section aria-labelledby={group.title} key={group.title}>
                            <h2 className="mb-4 font-semibold text-lg" id={group.title}>
                                {group.title}
                            </h2>

                            <div className={`grid grid-cols-1 ${GAP_SIZE} sm:grid-cols-2 lg:grid-cols-3`}>
                                {group.items.map((it) => (
                                    <motion.article
                                        className={`group flex items-start ${GAP_SIZE} rounded-lg ${BORDER_STYLE} bg-card ${CARD_PADDING} shadow-sm hover:shadow-md`}
                                        initial={{ opacity: INITIAL_OPACITY, y: INITIAL_Y }}
                                        key={it.id}
                                        onClick={handleCardClick(it.id)}
                                        onKeyDown={handleCardKey(it.id)}
                                        role="button"
                                        tabIndex={0}
                                        transition={{ duration: FADE_DURATION }}
                                        viewport={{ once: true }}
                                        whileInView={{ opacity: 1, y: FINAL_Y }}
                                    >
                                        <div
                                            aria-hidden
                                            className="flex h-12 w-12 items-center justify-center rounded-lg border border-border/30 bg-background p-2 text-primary transition-transform group-hover:scale-105"
                                        >
                                            {it.icon}
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="font-medium text-sm">{it.name}</h3>
                                            <p className="mt-1 text-muted-foreground text-xs">{it.description}</p>
                                        </div>
                                    </motion.article>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                {/* FOOTER */}
                <div className="mt-10 flex justify-end">
                    <Link className="text-sm underline" href="/">
                        Back to Integrations Overview
                    </Link>
                </div>
            </div>
        </main>
    );
}
