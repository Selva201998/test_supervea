"use client";

import {
  AtSign,
  Box,
  CalendarPlus,
  CheckSquare,
  CreditCard,
  Database,
  FileText,
  Layers,
  Mail,
  ShoppingCart,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type React from "react";
import Footer from "@/components/landing/footer/footer";

const ICON_SIZE = "h-5 w-5";
const CARD_PADDING = "p-4";
const GAP_SIZE = "gap-4";
const BORDER_STYLE = "border border-border/50";
const FADE_DURATION = 0.45;
const INITIAL_OPACITY = 0;
const INITIAL_Y = 6;
const FINAL_Y = 0;

const debug = (..._args: unknown[]): void => {
  return;
};

type Integration = {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
};
type IntegrationGroup = { title: string; items: Integration[] };

const INTEGRATIONS: IntegrationGroup[] = [
  {
    title: "Communication & Collaboration Integration",
    items: [
      {
        id: "slack",
        name: "Slack",
        description: `1. Converts Slack messages into actionable tasks so nothing gets forgotten during busy conversations.\n2. Sends smart nudges and reminders in Slack, reducing context switching between tools.\n3. Surfaces daily priorities directly inside Slack to keep teams aligned.\n4. Automates recurring approvals and workflows triggered from channels or direct messages.\n5. Posts real-time updates (deal changes, deadlines, expenses) so teams never miss key changes.`,
        icon: <Zap className={ICON_SIZE} />,
      },
      {
        id: "microsoft-teams",
        name: "Microsoft Teams",
        description: `1. Turns meeting notes and chats into structured tasks automatically.\n2. Provides adaptive cards with quick actions, reducing time spent navigating multiple systems.\n3. Delivers smart meeting preparation with summaries, agendas, and action items.\n4. Syncs project and CRM updates into Teams for unified visibility.\n5. Automates follow-ups after meetings to prevent action items from slipping through the cracks.`,
        icon: <Users className={ICON_SIZE} />,
      },
      {
        id: "gmail",
        name: "Gmail",
        description: `1. Summarises long threads and highlights decisions, action items, and deadlines.\n2. Drafts responses in your tone, reducing time spent composing emails.\n3. Automatically converts emails into tasks, reminders, and follow-up sequences.\n4. Prioritises critical emails based on urgency and context.\n5. Tags and organises conversations, reducing inbox overwhelm and manual sorting.`,
        icon: <AtSign className={ICON_SIZE} />,
      },
      {
        id: "google-calendar",
        name: "Google Calendar",
        description: `1. Resolves scheduling conflicts automatically with intelligent recommendations.\n2. Sends proactive meeting prep, including agenda overviews and previous context.\n3. Optimises your week with time-blocking suggestions based on workload.\n4. Syncs across tools to ensure tasks, deadlines, and events stay aligned.\n5. Handles meeting rescheduling, cancellation, and follow-up actions autonomously.`,
        icon: <CalendarPlus className={ICON_SIZE} />,
      },
      {
        id: "microsoft-outlook",
        name: "Microsoft Outlook + Calendar",
        description: `1. Centralises scheduling, reminders, and meeting prep into a single assistant experience.\n2. Drafts emails and follow-ups directly from your Outlook workflows.\n3. Detects overlapping commitments and suggests alternatives instantly.\n4. Converts calendar changes into structured tasks and next steps.\n5. Reduces manual admin by automating confirmations, reminders, and updates.`,
        icon: <Mail className={ICON_SIZE} />,
      },
      {
        id: "ClickUp",
        name: "ClickUp",
        description: `1. Automatically creates and updates tasks from emails, chats, and meetings.\n2. Tracks KPIs, milestones, and deadlines across spaces and lists.\n3. Syncs project updates into Slack/Teams for faster alignment.\n4. Alerts you to blockers and overdue tasks without checking ClickUp manually.\n5. Automates recurring workflows such as approvals, onboarding, and sprint reviews.`,
        icon: <CheckSquare className={ICON_SIZE} />,
      },
      {
        id: "jira",
        name: "Jira",
        description: `1. Surfaces sprint priorities, blockers, and progress summaries without entering Jira.\n2. Converts issues into executive-friendly overviews for faster decision-making.\n3. Sends smart reminders for upcoming deliverables based on sprint timelines.\n4. Automatically updates tasks across systems when Jira issues change status.\n5. Detects bottlenecks early and alerts teams before sprint goals are at risk.`,
        icon: <Layers className={ICON_SIZE} />,
      },
    ],
  },
  {
    title: "CRM Integration",
    items: [
      {
        id: "pipedrive",
        name: "Pipedrive",
        description: `1. Automatically syncs contacts and deals, reducing manual data entry.\n2. Creates task reminders whenever deals move stages.\n3. Sends alerts for stalled deals to accelerate follow-ups.\n4. Generates personalised follow-up drafts based on pipeline context.\n5. Provides daily pipeline snapshots to keep teams focused on what matters.`,
        icon: <Zap className={ICON_SIZE} />,
      },
      {
        id: "hubspot",
        name: "HubSpot",
        description: `1. Keeps contact, company, and deal records clean and unified in real time.\n2. Automates follow-up sequences based on deal activity.\n3. Highlights at-risk opportunities before they go cold.\n4. Converts HubSpot tasks and meetings into structured Supervea workflows.\n5. Syncs marketing, sales, and productivity insights for full-funnel visibility.`,
        icon: <Users className={ICON_SIZE} />,
      },
      {
        id: "salesforce",
        name: "Salesforce",
        description: `1. Syncs opportunities, contacts, tasks, and changes without manual effort.\n2. Triggers automated workflows when stages update or tasks are created.\n3. Sends real-time alerts into Slack/Teams for major pipeline changes.\n4. Improves forecasting accuracy with unified data views.\n5. Reduces CRM maintenance by preventing duplicate or inconsistent records.`,
        icon: <Database className={ICON_SIZE} />,
      },
      {
        id: "attio",
        name: "Attio",
        description: `1. Syncs modern relationship data into a unified contact layer.\n2. Automates personalised communications when attributes or lists change.\n3. Provides a clearer view of high-priority people and accounts.\n4. Converts attribute updates (like Priority or Status) into task automation.\n5. Improves workflow alignment for relationship-driven teams.`,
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
        description: `1. Provides automated daily store performance summaries.\n2. Detects revenue spikes or dips and alerts you instantly.\n3. Syncs orders, customers, and products into a unified data model.\n4. Automates fulfilment and financial follow-up tasks.\n5. Helps operators forecast more accurately with real-time insights.`,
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
        description: `1. Automates expense and invoice syncing for real-time financial visibility.\n2. Triggers reminders for overdue invoices.\n3. Reduces reconciliation time with unified transaction data.\n4. Helps teams avoid errors by eliminating duplicate manual entries.\n5. Connects finance insights to Slack/Teams for faster approvals.`,
        icon: <CreditCard className={ICON_SIZE} />,
      },
      {
        id: "xero",
        name: "Xero",
        description: `1. Syncs invoices, contacts, and transactions without manual downloads.\n2. Creates follow-up reminders for overdue payments automatically.\n3. Improves cash-flow visibility with smart daily insights.\n4. Simplifies reconciliation by mapping financial data into Supervea.\n5. Reduces financial admin with automated workflows and alerts.`,
        icon: <FileText className={ICON_SIZE} />,
      },
      {
        id: "powerbi",
        name: "Power BI",
        description: `1. Refreshes dashboards automatically when key data changes.\n2. Sends micro-insights and trends without opening Power BI.\n3. Links operational data (CRM, tasks, projects) with your BI layer.\n4. Provides real-time executive insights to drive faster decisions.\n5. Reduces reporting delays by triggering dataset updates via workflow events.`,
        icon: <Box className={ICON_SIZE} />,
      },
      {
        id: "tableau",
        name: "Tableau",
        description: `1. Automates dashboard refreshes based on workflow triggers.\n2. Delivers actionable summaries straight to Slack/Teams.\n3. Bridges operational data with visual analytics for deeper insights.\n4. Reduces manual reporting by embedding insights into your daily routine.\n5. Helps leaders spot trends and risks early with timely notifications.`,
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
        description: `1. Alerts teams instantly when spend thresholds or anomalies occur.\n2. Syncs transactions automatically for real-time financial oversight.\n3. Creates follow-up tasks for high-value purchases or policy exceptions.\n4. Helps finance teams detect unusual spending faster.\n5. Centralises spend insights, approvals, and alerts in one workflow.`,
        icon: <Users className={ICON_SIZE} />,
      },
      {
        id: "ramp",
        name: "Ramp",
        description: `1. Alerts teams instantly when spend thresholds or anomalies occur.\n2. Syncs transactions automatically for real-time financial oversight.\n3. Creates follow-up tasks for high-value purchases or policy exceptions.\n4. Helps finance teams detect unusual spending faster.\n5. Centralises spend insights, approvals, and alerts in one workflow.`,
        icon: <CreditCard className={ICON_SIZE} />,
      },
    ],
  },
];

export default function IntegrationDetailsPage() {
  const router = useRouter();

  const _handleBack = () => router.back();
  const handleCardKey = (id: string) => (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      debug(`open ${id}`);
    }
  };
  const handleCardClick = (id: string) => () => {
    debug(`open integration ${id}`);
  };

  return (
    <>
      <main className="min-h-screen bg-background px-6 py-12 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          {/* HEADER */}
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <h1 className="font-bold text-3xl sm:text-4xl">Integrations</h1>
              <p className="text-muted-foreground text-base sm:text-lg mt-2">
                Connect Supervea to the tools you already use.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                className="rounded-md border border-border/50 bg-background px-3 py-2 text-sm shadow-sm hover:shadow-md"
                href="/"
              >
                <span className="hidden sm:inline">Back to Home</span>
                <span className="sm:hidden">← Home</span>
              </Link>
            </div>
          </div>

          {/* GROUP LIST */}
          <div className="space-y-10">
            {INTEGRATIONS.map((group) => (
              <section aria-labelledby={group.title} key={group.title}>
                <h2
                  className="mb-4 font-semibold text-lg sm:text-xl"
                  id={group.title}
                >
                  {group.title}
                </h2>

                <div
                  className={`grid grid-cols-1 ${GAP_SIZE} sm:grid-cols-2 lg:grid-cols-3`}
                >
                  {group.items.map((it) => (
                    <motion.article
                      className={`group flex flex-col ${GAP_SIZE} rounded-lg ${BORDER_STYLE} bg-card ${CARD_PADDING} shadow-sm hover:shadow-md`}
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
                      {/* Row: Icon + Name */}
                      <div className="flex items-center gap-2">
                        <div
                          aria-hidden
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/30 bg-background p-2 text-primary transition-transform group-hover:scale-105"
                        >
                          {it.icon}
                        </div>
                        <h3 className="font-semibold text-base">{it.name}</h3>
                      </div>

                      {/* Description Below */}
                      <p
                        className="mt-1 text-sm leading-relaxed text-muted-foreground"
                        style={{ whiteSpace: "pre-wrap" }}
                      >
                        {it.description}
                      </p>
                    </motion.article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
