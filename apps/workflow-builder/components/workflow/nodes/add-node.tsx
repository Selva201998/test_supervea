"use client";

import type { NodeProps } from "@xyflow/react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type AddNodeData = {
  onClick?: () => void;
};

export function AddNode({ data }: NodeProps & { data?: AddNodeData }) {
  return (
    <div className="flex w-[34rem] max-w-[90vw] flex-col items-center justify-center gap-8 rounded-2xl border border-border border-dashed bg-background/50 p-10 backdrop-blur-sm sm:p-16">
      <div className="text-center">
        <h1 className="mb-3 font-bold text-4xl tracking-tight sm:text-5xl">
          Supervea
        </h1>
        <p className="mx-auto max-w-md text-base text-muted-foreground">
          Describe your workflow in plain language below, or drag a step to get
          started.
        </p>
      </div>
      <Button className="gap-2 px-6 shadow-lg" onClick={data.onClick} size="lg">
        <Plus className="size-4" />
        Add a Step
      </Button>
    </div>
  );
}
