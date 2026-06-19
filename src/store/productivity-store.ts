import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface EventItem {
    color?: string;
    date: string;
    description?: string;
    id: string;
    location?: string;
    stakeHolders?: string;
    time: string;
    title: string;
}

export interface TaskItem {
    completed: boolean;
    date?: string;
    id: string;
    priority?: "low" | "medium" | "high";
    time?: string;
    title: string;
}

interface ProductivityStore {
    addEvent: (event: EventItem) => void;

    addTask: (task: TaskItem) => void;

    deleteEvent: (id: string) => void;

    deleteTask: (id: string) => void;
    events: EventItem[];

    tasks: TaskItem[];

    toggleTask: (id: string) => void;

    updateEvent: (id: string, updates: Partial<EventItem>) => void;
}

export const useProductivityStore = create<ProductivityStore>()(
    persist(
        (set) => ({
            events: [],

            tasks: [],

            addEvent: (event) =>
                set((state) => ({
                    events: [...state.events, event],

                    tasks: state.tasks.some((t) => t.id === event.id)
                        ? state.tasks
                        : [
                              ...state.tasks,
                              {
                                  id: event.id,
                                  title: event.title,
                                  completed: false,
                                  priority: "medium",
                                  date: event.date,
                                  time: event.time,
                              },
                          ],
                })),

            updateEvent: (id, updates) =>
                set((state) => ({
                    events: state.events.map((event) =>
                        event.id === id
                            ? {
                                  ...event,
                                  ...updates,
                              }
                            : event
                    ),

                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? {
                                  ...task,
                                  title: updates.title ?? task.title,
                                  date: updates.date ?? task.date,
                                  time: updates.time ?? task.time,
                              }
                            : task
                    ),
                })),

            deleteEvent: (id) =>
                set((state) => ({
                    events: state.events.filter((event) => event.id !== id),

                    tasks: state.tasks.filter((task) => task.id !== id),
                })),

            addTask: (task) =>
                set((state) => ({
                    tasks: [...state.tasks, task],

                    events:
                        task.date && task.time
                            ? [
                                  ...state.events,
                                  {
                                      id: task.id,
                                      title: task.title,
                                      date: task.date,
                                      time: task.time,
                                  },
                              ]
                            : state.events,
                })),

            toggleTask: (id) =>
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? {
                                  ...task,
                                  completed: !task.completed,
                              }
                            : task
                    ),
                })),

            deleteTask: (id) =>
                set((state) => ({
                    tasks: state.tasks.filter((task) => task.id !== id),

                    events: state.events.filter((event) => event.id !== id),
                })),
        }),
        {
            name: "supervea-productivity",
        }
    )
);
