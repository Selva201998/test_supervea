// schema.ts

export interface CalendarCreateEventPayload {
    date: string; // "YYYY-MM-DD"
    time: string; // "HH:mm"
    title: string;
}

export interface CalendarReschedulePayload {
    eventId: string;
    newTime: string;
}

export interface CalendarActionBlock {
    data: {
        action: "create_event" | "reschedule_event";
        payload: CalendarCreateEventPayload | CalendarReschedulePayload;
    };
    type: "calendar_action";
}

export interface TaskItem {
    completed?: boolean;
    id: string;
    title: string;
}

export type TaskActionBlock =
    | {
          type: "task_action";
          data: {
              action: "create_task";
              payload: {
                  title: string;
              };
          };
      }
    | {
          type: "task_action";
          data: {
              action: "complete_task";
              payload: {
                  taskId: string;
              };
          };
      };

export interface EmailBlock {
    data: {
        to?: string;
        subject: string;
        body: string;
    };
    type: "email";
}

export interface SummaryBlock {
    data: {
        title?: string;
        content: string;
    };
    id?: string;
    type: "summary";
}

/* NEW: Task List Block */

export interface TaskListBlock {
    data: {
        title?: string;
        tasks: TaskItem[];
    };
    id?: string;
    type: "task_list";
}

/**
 * Extend this later for other AI block types
 */
export type UIBlock = CalendarActionBlock | TaskActionBlock | EmailBlock | SummaryBlock | TaskListBlock;
