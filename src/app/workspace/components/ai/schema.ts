// schema.ts

export type CalendarCreateEventPayload = {
  title: string;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:mm"
};

export type CalendarReschedulePayload = {
  eventId: string;
  newTime: string;
};

export type CalendarActionBlock = {
  type: "calendar_action";
  data: {
    action: "create_event" | "reschedule_event";
    payload: CalendarCreateEventPayload | CalendarReschedulePayload;
  };
};

export type TaskItem = {
  id: string;
  title: string;
  completed?: boolean;
};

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

export type EmailBlock = {
  type: "email";
  data: {
    to?: string;
    subject: string;
    body: string;
  };
};

export type SummaryBlock = {
  id?: string;
  type: "summary";
  data: {
    title?: string;
    content: string;
  };
};

/* NEW: Task List Block */

export type TaskListBlock = {
  id?: string;
  type: "task_list";
  data: {
    title?: string;
    tasks: TaskItem[];
  };
};

/**
 * Extend this later for other AI block types
 */
export type UIBlock =
  | CalendarActionBlock
  | TaskActionBlock
  | EmailBlock
  | SummaryBlock
  | TaskListBlock;
