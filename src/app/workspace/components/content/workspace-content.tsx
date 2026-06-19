"use client";

import CalendarSnapshot from "./calendar-snaphot";
import FocusCards from "./focus-cards";
import { calendar, focusCards, tasks } from "./mock-data";
import TaskList from "./task-list";

export default function WorkspaceContent() {
    return (
        <div className="w-full max-w-full overflow-hidden">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Focus */}
                <div className="min-w-0 lg:col-span-5">
                    <FocusCards items={focusCards} />
                </div>

                {/* Calendar */}
                <div className="min-w-0 lg:col-span-7">
                    <CalendarSnapshot calendar={calendar} />
                </div>

                {/* Tasks */}
                <div className="col-span-1 min-w-0 lg:col-span-12">
                    <TaskList tasks={tasks} />
                </div>
            </div>
        </div>
    );
}
