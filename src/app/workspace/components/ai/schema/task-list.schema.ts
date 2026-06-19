export interface TaskItem {
    completed: boolean;
    id: string;
    source: "user" | "ai";
    title: string;
}

export interface TaskListData {
    tasks: TaskItem[];
    title?: string;
}

export type TaskListBlock = UIBlockBase<"task_list", TaskListData>;
