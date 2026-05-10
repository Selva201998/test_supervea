"use client";

import FocusCards from "./focus-cards";
import TaskList from "./task-list";
import CalendarSnapshot from "./calendar-snaphot";

import { focusCards, tasks, calendar } from "./mock-data";

export default function WorkspaceContent() {
  return (
    <div className="w-full max-w-full overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Focus */}
        <div className="lg:col-span-5 min-w-0">
          <FocusCards items={focusCards} />
        </div>

        {/* Calendar */}
        <div className="lg:col-span-7 min-w-0">
          <CalendarSnapshot calendar={calendar} />
        </div>

        {/* Tasks */}
        <div className="col-span-1 lg:col-span-12 min-w-0">
          <TaskList tasks={tasks} />
        </div>
      </div>
    </div>
  );
}
