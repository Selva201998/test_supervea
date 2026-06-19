"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Workflow Builder lives in its own Next app under `apps/workflow-builder/`
 * (the Vercel template, customised in-place). In dev it runs on a separate
 * port; in prod we'll point this at the deployed subdomain. The
 * `NEXT_PUBLIC_WORKFLOW_BUILDER_URL` env var lets ops swap that URL without
 * redeploying the main app.
 */
const WORKFLOW_BUILDER_URL = process.env.NEXT_PUBLIC_WORKFLOW_BUILDER_URL ?? "http://localhost:3001";

interface NavItem {
    external?: boolean;
    href: string;
    label: string;
}

export default function Sidebar() {
    const pathname = usePathname();

    const navItems: NavItem[] = [
        { label: "Dashboard", href: "/workspace" },
        { label: "Instant Workflow", href: "/workspace/workflow" },
        {
            label: "Policy-Governed Workflows",
            href: "/workspace/policy-workflow",
        },
        { label: "Workflow Builder", href: WORKFLOW_BUILDER_URL, external: true },
        { label: "Calendar", href: "/workspace/calendar" },
        { label: "Tasks", href: "/workspace/task" },
        { label: "Email", href: "/workspace/email" },
        { label: "Insights", href: "/workspace/insights" },
        { label: "Daily Report", href: "/workspace/briefing" },
        { label: "Wallet", href: "" },
    ];

    return (
        <nav className="space-y-2 p-4">
            {navItems.map((item) =>
                item.external ? (
                    <a
                        className="flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-gray-100"
                        href={item.href}
                        key={item.label}
                        rel="noopener"
                        target="_blank"
                    >
                        {item.label}
                        <ExternalLink className="text-gray-400" size={12} />
                    </a>
                ) : (
                    <Link
                        className={`block rounded-md px-3 py-2 text-sm ${
                            pathname === item.href ? "bg-gray-200 font-medium" : "hover:bg-gray-100"
                        }`}
                        href={item.href}
                        key={item.label}
                    >
                        {item.label}
                    </Link>
                )
            )}
        </nav>
    );
}
