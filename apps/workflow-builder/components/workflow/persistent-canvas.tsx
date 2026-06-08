"use client";

import { usePathname } from "next/navigation";
import { WorkflowCanvas } from "./workflow-canvas";

export function PersistentCanvas() {
  const pathname = usePathname();

  // Show canvas on homepage and workflow pages
  const showCanvas = pathname === "/" || pathname.startsWith("/workflows/");

  if (!showCanvas) {
    return null;
  }

  // Framed presentation: a muted backdrop with the builder inside a rounded,
  // bordered, shadowed card (matches the reference design). The toolbar, AI bar
  // and sidebar are absolutely positioned inside WorkflowCanvas, so they sit
  // within the frame automatically.
  return (
    <div className="fixed inset-0 z-0 bg-muted/50 p-2 sm:p-3">
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
        <WorkflowCanvas />
      </div>
    </div>
  );
}
