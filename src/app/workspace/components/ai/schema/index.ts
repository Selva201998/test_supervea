import { TaskListBlock } from "./task-list.schema";
import { SummaryBlock } from "./summary.schema";
import { FocusListBlock } from "./focus-list.schema";
import { InfoBlock } from "./info.schema";
import { ErrorBlock } from "./error.schema";

export type UIBlock =
  | TaskListBlock
  | SummaryBlock
  | FocusListBlock
  | InfoBlock
  | ErrorBlock;
