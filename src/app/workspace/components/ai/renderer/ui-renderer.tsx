"use client";

import type { UIBlock } from "../schema";
import AICalendarAction from "./components/ai-calendar-action";
import AISummary from "./components/ai-summary";
import AITaskList from "./components/ai-task-list";
import EmailBlock from "./email-block";

interface UIRendererProps {
    blocks: UIBlock[];
    onMutation?: (block: any) => void;
}

export default function UIRenderer({ blocks, onMutation }: UIRendererProps) {
    return (
        <div className="space-y-4">
            {blocks.map((block, index) => {
                const key = block.id || index;

                switch (block.type) {
                    case "summary":
                        if (typeof block.data?.content !== "string") {
                            return (
                                <div className="rounded-lg bg-red-50 p-3 text-red-600 text-sm" key={key}>
                                    Invalid summary block format
                                </div>
                            );
                        }

                        return <AISummary content={block.data.content} key={key} title={block.data.title} />;

                    case "task_list":
                        if (!Array.isArray(block.data?.tasks)) {
                            return (
                                <div className="rounded-lg bg-red-50 p-3 text-red-600 text-sm" key={key}>
                                    Invalid task_list block format
                                </div>
                            );
                        }

                        return <AITaskList key={key} tasks={block.data.tasks} title={block.data.title} />;

                    case "calendar_action":
                        return <AICalendarAction block={block} key={key} onExecute={onMutation} />;

                    case "email":
                        return <EmailBlock data={block.data} key={key} />;

                    default:
                        return (
                            <div className="rounded-lg bg-red-50 p-3 text-red-600 text-sm" key={key}>
                                Unsupported UI block type: {block.type}
                            </div>
                        );
                }
            })}
        </div>
    );
}
