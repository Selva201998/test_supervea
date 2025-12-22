"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import React from "react";

import Container from "@/components/common/container";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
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
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";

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

export function Modal({
  open,
  onClose,
  title,
  content,
}: IntegrationModalProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent>
        {/* Motion goes INSIDE DialogContent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative flex flex-col gap-2"
        >
          {title && (
            <DialogTitle className="text-lg font-semibold">{title}</DialogTitle>
          )}

          {content?.map((item, idx) => (
            <p key={idx} className="text-sm whitespace-pre-wrap">
              {item}
            </p>
          ))}
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

export function Integrations() {
  const router = useRouter();
  const DEFAULT_RADIUS = 220;
  const ORBIT_SPEED_DEFAULT = 0.01;
  const [radius, setRadius] = React.useState(DEFAULT_RADIUS);
  const [paused, setPaused] = React.useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalTitle, setModalTitle] = React.useState<string | null>(null);
  const [modalContent, setModalContent] = React.useState<string[] | null>(null);
  const [hoveredId, setHoveredId] = React.useState<number | null>(null);

  //   React.useEffect(() => {
  //   setPaused(modalOpen);
  // }, [modalOpen]);
  const isPaused = hoveredId !== null || modalOpen;

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setRadius(180); // Smaller orbit for mobile
      } else if (window.innerWidth < 1024) {
        setRadius(200); // Medium orbit for tablet
      } else {
        setRadius(240); // Full size for desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="relative w-full overflow-hidden py-16 z-0 lg:py-24">
      <MaxWidthWrapper className="relative">
        <div className="mb-20 flex flex-col items-center gap-3 text-center">
          <div className="mb-4">
            <SectionBadge title="Integrations" />
          </div>

          <h2 className="font-semibold text-2xl md:text-4xl">
            Integrate with your favorite connectors

          </h2>

          <p className="mt-2 text-base text-muted-foreground">
            Connect seamlessly with popular platforms and services to enhance
            your workflow.
          </p>
        </div>

        <div className="relative w-full flex items-center justify-center py-16 sm:py-20 md:py-24">
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
          >
            <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-3 shadow-lg sm:h-56 sm:w-56 md:h-64 md:w-64 relative z-50">
              <h3 className="mb-2 text-center font-bold text-base text-foreground sm:text-lg md:text-2xl">
                Tools
              </h3>
              <p className="mb-3 text-center text-[10px] text-muted-foreground sm:text-sm">
                Connect your favorite tools to enhance your workflow.
              </p>
              <Button
                onClick={() => router.push("/integration-details")}
                size="xs"
                type="button"
              >
                View More
              </Button>
            </div>
          </motion.div>

          <div className="absolute inset-0 flex items-center justify-center z-10">
            <CircularMotion
              radius={radius}
              speed={isPaused ? 0 : ORBIT_SPEED_DEFAULT}
            >
              {orbitItems.map((item) => (
                <motion.button
                  type="button"
                  className="cursor-pointer pointer-events-auto flex flex-col items-center justify-center gap-1 p-2 
                 hover:ring-2 hover:ring-neutral-500 hover:ring-offset-2 focus:outline-none sm:p-3 transition-all duration-200"
                  key={item.id}
                  onClick={() => {
                    setModalTitle(item.label);
                    setModalContent(INTEGRATION_MESSAGES[item.key]);
                    setModalOpen(true);
                  }}
                  onMouseEnter={() => {
                    setHoveredId(item.id);
                    setPaused(true); // pause orbit on hover
                  }}
                  onMouseLeave={() => {
                    setHoveredId(null);
                    setPaused(false); // resume orbit
                  }}
                >
                  <motion.div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg shadow-sm 
                    sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 
                    bg-primary/10`} // Keep icon background constant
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
      </MaxWidthWrapper>

      <Modal
        content={modalContent}
        onClose={() => setModalOpen(false)}
        open={modalOpen}
        title={modalTitle}
      />
    </section>
  );
}
