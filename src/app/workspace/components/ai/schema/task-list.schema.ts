export type TaskItem = {
  id: string;
  title: string;
  completed: boolean;
  source: "user" | "ai";
};

export type TaskListData = {
  title?: string;
  tasks: TaskItem[];
};

export type TaskListBlock = UIBlockBase<"task_list", TaskListData>;
