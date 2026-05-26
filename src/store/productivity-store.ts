import { create } from "zustand";
import { persist } from "zustand/middleware";

export type EventItem = {
  id: string;
  title: string;
  time: string;
  date: string;
  description?: string;
  location?: string;
  stakeHolders?: string;
  color?: string;
};

export type TaskItem = {
  id: string;
  title: string;
  completed: boolean;
  priority?: "low" | "medium" | "high";
  date?: string;
  time?: string;
};

type ProductivityStore = {
  events: EventItem[];

  tasks: TaskItem[];

  addEvent: (event: EventItem) => void;

  updateEvent: (id: string, updates: Partial<EventItem>) => void;

  deleteEvent: (id: string) => void;

  addTask: (task: TaskItem) => void;

  toggleTask: (id: string) => void;

  deleteTask: (id: string) => void;
};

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
              : event,
          ),

          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  title: updates.title ?? task.title,
                  date: updates.date ?? task.date,
                  time: updates.time ?? task.time,
                }
              : task,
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
              : task,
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
    },
  ),
);
