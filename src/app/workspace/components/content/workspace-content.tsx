// app/workspace/components/content/workspace-content.tsx
"use client";

import FocusCards from "./focus-cards";
import TaskList from "./task-list";
import CalendarSnapshot from "./calendar-snaphot";

import { focusCards, tasks, calendar } from "./mock-data";

export default function WorkspaceContent() {
  return (
    <div className="grid grid-cols-12 gap-4">
      {/* Focus */}
      <div className="col-span-5">
        <FocusCards items={focusCards} />
      </div>

      {/* Calendar */}
      <div className="col-span-7">
        <CalendarSnapshot calendar={calendar} />
      </div>

      {/* Tasks */}
      <div className="col-span-12">
        <TaskList tasks={tasks} />
      </div>
    </div>
  );
}
