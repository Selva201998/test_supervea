"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/workspace" },
    { label: "Instant Workflow", href: "/workspace/workflow" },
    { label: "Calendar", href: "/workspace/calendar" },
    { label: "Tasks", href: "/workspace/task" },
    { label: "Email", href: "/workspace/email" },
    { label: "Insights", href: "/workspace/insights" },
    { label: "Daily Report", href: "/workspace/briefing" },
    { label: "Wallet", href: "" },
  ];

  return (
    <nav className="p-4 space-y-2">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`block rounded-md px-3 py-2 text-sm
            ${
              pathname === item.href
                ? "bg-gray-200 font-medium"
                : "hover:bg-gray-100"
            }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
