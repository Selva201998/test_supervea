type MutationContext = {
  setTasks?: React.Dispatch<React.SetStateAction<any[]>>;
  setEvents?: React.Dispatch<React.SetStateAction<any[]>>;
};

type MutationHandler = (payload: any, ctx: MutationContext) => void;

export const mutationRegistry: Record<string, MutationHandler> = {
  // TASKS
  create_task: (payload, ctx) => {
    ctx.setTasks?.((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: payload.title,
        completed: false,
      },
    ]);
  },

  complete_task: (payload, ctx) => {
    ctx.setTasks?.((prev) =>
      prev.map((task) =>
        task.id === payload.taskId ? { ...task, completed: true } : task,
      ),
    );
  },

  // CALENDAR
  create_event: (payload, ctx) => {
    ctx.setEvents?.((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: payload.title,
        date: payload.date,
        time: payload.time,
      },
    ]);
  },

  reschedule_event: (payload, ctx) => {
    ctx.setEvents?.((prev) =>
      prev.map((event) =>
        event.id === payload.eventId
          ? { ...event, time: payload.newTime }
          : event,
      ),
    );
  },
};
