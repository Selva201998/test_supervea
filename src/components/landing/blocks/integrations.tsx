"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import React from "react";
import Container from "@/components/common/container";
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

const ORBIT_SPEED = 0.02;
const _ICON_WRAPPER_SIZE = 20; // intentionally unused

// extracted constants to satisfy no-magic-numbers rule
const DEFAULT_ORBIT_RADIUS = 320;
const SSR_FALLBACK_RADIUS = 200;
const RADIUS_SMALL = 120;
const RADIUS_TABLET = 180;
const RADIUS_LARGE = 240;

const VIEWPORT_XS = 480;
const VIEWPORT_SM = 640;
const VIEWPORT_MD = 768;
const VIEWPORT_LG = 1024;

const CENTER_DIAMETER_SM = 192; // h-48
const CENTER_DIAMETER_MD = 256; // sm:h-64
const CENTER_DIAMETER_LG = 320; // md:h-80
const CENTER_DIAMETER_XL = 384; // lg:h-96

const CARD_SIZE_SM = 48;
const CARD_SIZE_MD = 64;
const CARD_SIZE_LG = 80;

const CENTER_PADDING = 48;

const orbitItems = [
    { id: 1, icon: <HubSpot />, label: "CRM", platforms: "Pipedrive, HubSpot, Salesforce, Attio" },
    { id: 2, icon: <Shopify />, label: "E-Commerce", platforms: "Shopify" },
    { id: 3, icon: <BarChart3 />, label: "Accounting & BI", platforms: "QuickBooks, Xero, Power BI, Tableau" },
    { id: 4, icon: <Users />, label: "ERP & Workforce", platforms: "Workday, Ramp" },
    { id: 5, icon: <Slack />, label: "Communication", platforms: "Slack, Microsoft Teams" },
    { id: 6, icon: <Outlook />, label: "Email & Calendar", platforms: "Gmail, Office 365, Zoho Mail" },
    { id: 7, icon: <JIRA />, label: "Collaboration", platforms: "ClickUp, Notion, JIRA, Trello" },
];

export function Integrations() {
    const router = useRouter();
    // start with a safe default; effect will compute correct value on mount
    const [radius, setRadius] = React.useState(DEFAULT_ORBIT_RADIUS);

    const getResponsiveRadius = React.useCallback(() => {
        if (typeof window === "undefined") {
            return SSR_FALLBACK_RADIUS;
        }

        const width = window.innerWidth;

        // Base radius values used previously (kept for compatibility)
        let baseRadius = DEFAULT_ORBIT_RADIUS;
        if (width < VIEWPORT_XS) {
            baseRadius = RADIUS_SMALL;
        } else if (width < VIEWPORT_MD) {
            baseRadius = RADIUS_TABLET;
        } else if (width < VIEWPORT_LG) {
            baseRadius = RADIUS_LARGE;
        }

        const getCenterDiameter = (w: number) => {
            if (w < VIEWPORT_SM) {
                return CENTER_DIAMETER_SM;
            }
            if (w < VIEWPORT_MD) {
                return CENTER_DIAMETER_MD;
            }
            if (w < VIEWPORT_LG) {
                return CENTER_DIAMETER_LG;
            }
            return CENTER_DIAMETER_XL;
        };

        const centerDiameter = getCenterDiameter(width);
        const minRadiusToAvoidOverlap = Math.ceil(centerDiameter / 2 + CENTER_PADDING);

        // ensure radius is at least large enough so orbit items don't sit over the central card
        return Math.max(baseRadius, minRadiusToAvoidOverlap);
    }, []);

    React.useEffect(() => {
        const update = () => setRadius(getResponsiveRadius());
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [getResponsiveRadius]);

    return (
        <section className="relative w-full overflow-hidden py-6 lg:py-16">
            <div className="-top-1/2 -left-1/4 pointer-events-none absolute h-full w-1/2 rounded-full bg-gradient-to-br from-primary/5 to-primary/5 opacity-70 blur-3xl dark:opacity-40" />
            <div className="-bottom-1/2 -right-1/4 pointer-events-none absolute h-full w-1/2 rounded-full bg-gradient-to-tl from-secondary/20 to-secondary/5 opacity-70 blur-3xl dark:opacity-40" />

            <div className="container relative px-4 md:px-6">
                <div className="mb-12 flex flex-col items-center gap-3 text-center">
                    <Container animation="fadeDown" className="mb-6" delay={0.3}>
                        <SectionBadge title="Integrations" />
                    </Container>

                    <h2 className="text-balance font-semibold text-2xl md:text-4xl">
                        Integrate with your favorite tools
                    </h2>
                    <p className="mt-3 text-md text-muted-foreground">
                        Connect seamlessly with popular platforms and services to enhance your workflow.
                    </p>
                </div>

                <div className="relative mt-16 min-h-[500px] md:min-h-[600px] lg:min-h-[700px]">
                    <motion.div
                        className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 z-30 flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 via-primary/10 to-transparent sm:h-64 sm:w-64 md:h-80 md:w-80 lg:h-96 lg:w-96"
                        initial={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                    >
                        <div
                            className={`flex h-${CARD_SIZE_SM} w-${CARD_SIZE_SM} items-center justify-center rounded-full border border-border/50 bg-background p-6 shadow-lg backdrop-blur-sm sm:h-${CARD_SIZE_MD} sm:w-${CARD_SIZE_MD} md:h-${CARD_SIZE_LG} md:w-${CARD_SIZE_LG}`}
                        >
                            <div className="text-center">
                                <h3 className="mb-2 font-bold text-lg md:text-2xl">Tools</h3>
                                <p className="mb-4 text-muted-foreground text-xs sm:text-sm">
                                    Connect your favorite tools to enhance your workflow.
                                </p>
                                <Button
                                    className="group"
                                    onClick={() => router.push("/integration-details")}
                                    onKeyDown={(e: React.KeyboardEvent) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            router.push("/integration-details");
                                        }
                                    }}
                                    size="sm"
                                    type="button"
                                >
                                    View More
                                </Button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Centered wrapper so CircularMotion origin matches the central card on all breakpoints */}
                    <div
                        aria-hidden="false"
                        className="-translate-x-1/2 -translate-y-1/2 pointer-events-none absolute top-1/2 left-1/2 z-20 flex h-48 w-48 items-center justify-center sm:h-64 sm:w-64 md:h-80 md:w-80 lg:h-96 lg:w-96"
                    >
                        {/* make CircularMotion fill this fixed-size box so its origin = center card center */}
                        <div className="relative h-full w-full">
                            <CircularMotion radius={radius} speed={ORBIT_SPEED}>
                                {orbitItems.map((item) => (
                                    <motion.div
                                        className="group pointer-events-auto absolute inset-0 m-auto flex cursor-pointer flex-col items-center justify-center gap-1 sm:gap-2"
                                        key={item.id}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <motion.div
                                            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full sm:h-14 sm:w-14 md:h-16 md:w-16"
                                            whileHover={{ y: -4 }}
                                        >
                                            {item.icon}
                                        </motion.div>

                                        <div className="text-center">
                                            <span className="font-bold text-foreground text-xs transition-colors group-hover:text-primary">
                                                {item.label}
                                            </span>
                                            <p className="hidden max-w-[80px] text-[10px] text-muted-foreground transition-colors group-hover:text-foreground/70 sm:block">
                                                {item.platforms}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </CircularMotion>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
