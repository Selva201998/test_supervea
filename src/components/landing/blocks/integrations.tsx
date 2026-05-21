"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import React from "react";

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

// ─── Types ────────────────────────────────────────────────────────────────────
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

// ─── Helper ───────────────────────────────────────────────────────────────────
// INTEGRATION_MESSAGES uses \n between numbered items.
// Split on newlines, then strip leading "1. " "2. " numbering for clean display.
function toLines(content: string | string[] | null | undefined): string[] {
  if (!content) return [];
  const raw = Array.isArray(content) ? content.join("\n") : content;
  return raw
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

// ─── Modal ────────────────────────────────────────────────────────────────────
type IntegrationModalProps = {
  open: boolean;
  onClose: () => void;
  title: string | null;
  content: string | string[] | null;
};

export function Modal({
  open,
  onClose,
  title,
  content,
}: IntegrationModalProps) {
  const item = orbitItems.find((o) => o.label === title);
  const lines = toLines(content);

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
          {/* Header */}
          <div className="flex items-center gap-3 px-6 pt-6 pb-4 border-b border-border/50">
            {item && (
              <div className="h-9 w-9 shrink-0 flex items-center justify-center">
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

          {/* Content — each numbered line gets its own row with divider */}
          <div className="px-6 py-2 flex flex-col divide-y divide-border/30">
            {lines.map((line, idx) => (
              <p
                key={idx}
                className="py-2.5 text-xs text-muted-foreground leading-relaxed"
              >
                {line}
              </p>
            ))}
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Mobile grid card ─────────────────────────────────────────────────────────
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
  modalOpen,
  orbitItems,
  onItemClick,
  router,
}: {
  radius: number;
  modalOpen: boolean;
  orbitItems: OrbitItemType[];
  onItemClick: (item: OrbitItemType) => void;
  router: ReturnType<typeof useRouter>;
}) {
  const ORBIT_SPEED = 0.01;

  return (
    <div
      className="relative w-full flex items-center justify-center"
      style={{ height: radius * 2 + 120 }}
    >
      {/* Center circle — Supervea hub */}
      <motion.div
        className="flex items-center z-50 justify-center"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative flex h-48 w-48 md:h-56 md:w-56 items-center justify-center z-50">
          {/* Outer dashed ring — slow clockwise rotation */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: "1px dashed rgba(0,0,0,0.18)" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />

          {/* Inner counter-rotating dotted ring */}
          <motion.div
            className="absolute rounded-full"
            style={{ inset: "18%", border: "0.75px dotted rgba(0,0,0,0.12)" }}
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />

          {/* Glass disc */}
          <div
            className="absolute rounded-full bg-background/90 border border-border/25 shadow-inner"
            style={{ inset: "22%" }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-2.5">
            {/* Black orb */}
            <div
              className="relative flex items-center justify-center"
              style={{ width: 64, height: 64 }}
            >
              {/* Subtle glow */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,0,0,0.12) 0%, transparent 70%)",
                  transform: "scale(1.4)",
                }}
              />
              {/* Orb */}
              <div
                className="relative flex items-center justify-center rounded-full"
                style={{
                  width: 60,
                  height: 60,
                  background:
                    "linear-gradient(145deg, #2C2C2C 0%, #111111 50%, #000000 100%)",
                  boxShadow:
                    "0 6px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.12)",
                }}
              >
                {/* S lettermark */}
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  style={{ width: 26, height: 26 }}
                >
                  <path
                    d="M19 9.5C19 9.5 17 7 14 7C11 7 8.5 9 8.5 11.5C8.5 14 11 15.2 14 15.8C17 16.4 19.5 17.6 19.5 20.2C19.5 22.8 17 24.5 14 24.5C11 24.5 8.5 22.5 8.5 22.5"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Wordmark */}
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "0.22em",
                color: "var(--color-text-secondary, #888)",
                textTransform: "uppercase",
              }}
            >
              Supervea
            </span>

            {/* View All pill */}
            <button
              type="button"
              onClick={() => router.push("/integration-details")}
              style={{
                borderRadius: 999,
                border: "0.75px solid rgba(0,0,0,0.25)",
                background: "var(--color-background-primary, #fff)",
                padding: "4px 16px",
                fontSize: 11,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                color: "var(--color-text-primary, #111)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(0,0,0,0.06)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "var(--color-background-primary, #fff)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "rgba(0,0,0,0.25)";
              }}
            >
              View All
            </button>
          </div>
        </div>
      </motion.div>

      {/* Orbit ring — pointer-events-none on wrapper; mouse tracking handled inside CircularMotion */}
      <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
        <CircularMotion radius={radius} speed={modalOpen ? 0 : ORBIT_SPEED}>
          {orbitItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onItemClick(item)}
              className="cursor-pointer flex flex-col items-center justify-center gap-1 p-2 rounded-lg focus:outline-none"
            >
              <div className="flex h-10 w-10 items-center justify-center md:h-12 md:w-12 lg:h-14 lg:w-14">
                {item.icon}
              </div>
              <div className="flex flex-col items-center text-center gap-0.5">
                <span className="whitespace-nowrap font-semibold text-foreground text-xs">
                  {item.label}
                </span>
                <p className="max-w-[80px] text-[10px] text-muted-foreground leading-tight text-center">
                  {item.platforms}
                </p>
              </div>
            </button>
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
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalTitle, setModalTitle] = React.useState<string | null>(null);
  const [modalContent, setModalContent] = React.useState<
    string | string[] | null
  >(null);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      if (w < 768) setRadius(0);
      else if (w < 1024) setRadius(200);
      else setRadius(240);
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
    <section className="relative w-full overflow-hidden pt-6 pb-8 lg:pt-8 lg:pb-12">
      <MaxWidthWrapper className="relative border-r border-l pt-8 pb-8 lg:pt-10 lg:pb-12">
        {/* Section header */}
        <div className="mb-8 flex flex-col items-center gap-3 text-center lg:mb-12">
          <div className="mb-2">
            <SectionBadge title="Integrations" />
          </div>
          <PageTitle title="Integrate With Your Favorite Connectors" />
          <p className="mt-2 text-sm text-muted-foreground whitespace-normal md:whitespace-nowrap text-center">
            Connect seamlessly with popular platforms and services to enhance
            your workflow.
          </p>
        </div>

        {isMobile ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {orbitItems.map((item) => (
              <IntegrationCard
                key={item.id}
                item={item}
                onClick={() => openModal(item)}
              />
            ))}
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
          <DesktopOrbit
            radius={radius}
            modalOpen={modalOpen}
            orbitItems={orbitItems}
            onItemClick={openModal}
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
