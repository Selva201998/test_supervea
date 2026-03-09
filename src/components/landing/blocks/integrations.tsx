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
import PageTitle from "@/components/common/page-title";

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
  // Find the matching orbit item for the icon
  const item = orbitItems.find((o) => o.label === title);

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="p-0 rounded-2xl overflow-hidden max-w-md border-0 shadow-2xl">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ type: "spring", damping: 28, stiffness: 320 }}
          className="flex flex-col"
        >
          {/* Header — matches features modal */}
          <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-border/50">
            <div className="flex items-center gap-3">
              {item && (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl shrink-0">
                  {item.icon}
                </div>
              )}
              <div>
                {title && (
                  <DialogTitle className="text-sm font-semibold text-foreground leading-tight">
                    {title}
                  </DialogTitle>
                )}
                {item && (
                  <p className="mt-0.5 text-xs text-muted-foreground leading-snug">
                    {item.platforms}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-5 flex flex-col gap-2">
            {content?.map((item, idx) => (
              <p
                key={idx}
                className="text-xs text-muted-foreground leading-relaxed py-1 border-b border-border/30 last:border-0"
              >
                {item}
              </p>
            ))}
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Mobile grid card ────────────────────────────────────────────────────────
function IntegrationCard({
  item,
  onClick,
}: {
  item: OrbitItemType;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center gap-2 rounded-xl border border-border/40 bg-card p-4 text-center shadow-sm transition-all duration-200 hover:border-border hover:shadow-md hover:bg-muted/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="flex h-10 w-10 items-center justify-center">
        {item.icon}
      </div>
      <span className="text-xs font-semibold text-foreground">
        {item.label}
      </span>
      <p className="text-[10px] text-muted-foreground leading-snug">
        {item.platforms}
      </p>
    </button>
  );
}

// ─── Desktop orbit ────────────────────────────────────────────────────────────
function DesktopOrbit({
  radius,
  isPaused,
  orbitItems,
  onItemClick,
  onItemHover,
  router,
}: {
  radius: number;
  isPaused: boolean;
  orbitItems: OrbitItemType[];
  onItemClick: (item: OrbitItemType) => void;
  onItemHover: (id: number | null) => void;
  router: ReturnType<typeof useRouter>;
}) {
  const ORBIT_SPEED_DEFAULT = 0.01;

  return (
    // Fixed height container — no overflow bleed
    <div
      className="relative w-full flex items-center justify-center"
      style={{ height: radius * 2 + 120 }}
    >
      {/* Center circle */}
      <motion.div
        className="flex items-center z-50 justify-center"
        initial={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
      >
        <div className="flex h-48 w-48 flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-4 shadow-lg md:h-56 md:w-56 relative z-50">
          <h3 className="mb-1 text-center font-bold text-base text-foreground md:text-lg">
            Tools
          </h3>
          <p className="mb-3 text-center text-[10px] text-muted-foreground md:text-xs">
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

      {/* Orbit */}
      <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
        <CircularMotion
          radius={radius}
          speed={isPaused ? 0 : ORBIT_SPEED_DEFAULT}
        >
          {orbitItems.map((item) => (
            <motion.button
              type="button"
              className="cursor-pointer pointer-events-auto flex flex-col items-center justify-center gap-1 p-2 rounded-lg hover:ring-2 hover:ring-neutral-300 hover:ring-offset-2 focus:outline-none transition-all duration-200"
              key={item.id}
              onClick={() => onItemClick(item)}
              onMouseEnter={() => onItemHover(item.id)}
              onMouseLeave={() => onItemHover(null)}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg md:h-12 md:w-12 lg:h-14 lg:w-14">
                {item.icon}
              </div>
              <div className="text-center">
                <span className="block whitespace-nowrap font-semibold text-foreground text-xs">
                  {item.label}
                </span>
                <p className="max-w-[80px] text-[10px] text-muted-foreground leading-tight">
                  {item.platforms}
                </p>
              </div>
            </motion.button>
          ))}
        </CircularMotion>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function Integrations() {
  const router = useRouter();
  const [radius, setRadius] = React.useState(220);
  const [hoveredId, setHoveredId] = React.useState<number | null>(null);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalTitle, setModalTitle] = React.useState<string | null>(null);
  const [modalContent, setModalContent] = React.useState<string[] | null>(null);
  const [isMobile, setIsMobile] = React.useState(false);

  const isPaused = hoveredId !== null || modalOpen;

  React.useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      if (w < 768) {
        setRadius(0); // unused on mobile
      } else if (w < 1024) {
        setRadius(200);
      } else {
        setRadius(240);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const openModal = (item: OrbitItemType) => {
    setModalTitle(item.label);
    setModalContent(INTEGRATION_MESSAGES[item.key]);
    setModalOpen(true);
  };

  return (
    // overflow-hidden prevents orbit bleed on desktop, no more page-width flicker
    <section className="relative w-full overflow-hidden pt-6 pb-8 lg:pt-8 lg:pb-12">
      <MaxWidthWrapper className="relative border-r border-l pt-8 pb-8 lg:pt-10 lg:pb-12">
        {/* Section header */}
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
          <div className="mb-2">
            <SectionBadge title="Integrations" />
          </div>
          <PageTitle title="Integrate With Your Favorite Connectors" />
          <p className="mt-2 text-sm text-muted-foreground whitespace-normal md:whitespace-nowrap text-center">
            Connect seamlessly with popular platforms and services to enhance
            your workflow.
          </p>
        </div>

        {/* Mobile: static grid */}
        {isMobile ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {orbitItems.map((item) => (
              <IntegrationCard
                key={item.id}
                item={item}
                onClick={() => openModal(item)}
              />
            ))}
            {/* View More card */}
            <button
              type="button"
              onClick={() => router.push("/integration-details")}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border/60 bg-muted/20 p-4 text-center transition-all hover:bg-muted/40 focus:outline-none"
            >
              <span className="text-xs font-semibold text-muted-foreground">
                View All
              </span>
            </button>
          </div>
        ) : (
          /* Desktop: orbit animation */
          <DesktopOrbit
            radius={radius}
            isPaused={isPaused}
            orbitItems={orbitItems}
            onItemClick={openModal}
            onItemHover={setHoveredId}
            router={router}
          />
        )}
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
