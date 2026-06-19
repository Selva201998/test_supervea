import type { ErrorBlock } from "./error.schema";
import type { FocusListBlock } from "./focus-list.schema";
import type { InfoBlock } from "./info.schema";
import type { SummaryBlock } from "./summary.schema";
import type { TaskListBlock } from "./task-list.schema";

export type UIBlock = TaskListBlock | SummaryBlock | FocusListBlock | InfoBlock | ErrorBlock;
