interface MutationContext {
    addEvent?: (event: any) => void;
    addTask?: (task: any) => void;

    toggleTask?: (id: string) => void;

    updateEvent?: (id: string, updates: Partial<any>) => void;
}

type MutationHandler = (payload: any, ctx: MutationContext) => void;

export const mutationRegistry: Record<string, MutationHandler> = {
    // TASKS
    create_task: (payload, ctx) => {
        ctx.addTask?.({
            id: crypto.randomUUID(),
            title: payload.title,
            completed: false,
            priority: "medium",
            date: payload.date,
            time: payload.time,
        });
    },

    complete_task: (payload, ctx) => {
        ctx.toggleTask?.(payload.taskId);
    },

    // CALENDAR
    create_event: (payload, ctx) => {
        ctx.addEvent?.({
            id: crypto.randomUUID(),
            title: payload.title,
            date: payload.date,
            time: payload.time,
        });
    },

    reschedule_event: (payload, ctx) => {
        ctx.updateEvent?.(payload.eventId, {
            time: payload.newTime,
        });
    },
};
