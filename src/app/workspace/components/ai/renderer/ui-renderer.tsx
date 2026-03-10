"use client";

import { UIBlock } from "../schema";
import EmailBlock from "./email-block";
import AITaskList from "./components/ai-task-list";
import AISummary from "./components/ai-summary";
import AICalendarAction from "./components/ai-calendar-action";

type UIRendererProps = {
  blocks: UIBlock[];
  onMutation?: (block: any) => void;
};

export default function UIRenderer({ blocks, onMutation }: UIRendererProps) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        const key = block.id || index;

        switch (block.type) {
          case "summary":
            if (typeof block.data?.content !== "string") {
              return (
                <div
                  key={key}
                  className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
                >
                  Invalid summary block format
                </div>
              );
            }

            return (
              <AISummary
                key={key}
                title={block.data.title}
                content={block.data.content}
              />
            );

          case "task_list":
            if (!Array.isArray(block.data?.tasks)) {
              return (
                <div
                  key={key}
                  className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
                >
                  Invalid task_list block format
                </div>
              );
            }

            return (
              <AITaskList
                key={key}
                title={block.data.title}
                tasks={block.data.tasks}
              />
            );

          case "calendar_action":
            return (
              <AICalendarAction
                key={key}
                block={block}
                onExecute={onMutation}
              />
            );

          case "email":
            return <EmailBlock key={key} data={block.data} />;

          default:
            return (
              <div
                key={key}
                className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
              >
                Unsupported UI block type: {block.type}
              </div>
            );
        }
      })}
    </div>
  );
}
