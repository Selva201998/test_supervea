export type UIBlockType =
  | "task_list"
  | "summary"
  | "focus_list"
  | "info"
  | "CalendarActionBlock"
  | "error";

export type UIBlockBase<TType extends UIBlockType, TData> = {
  id: string;
  type: TType;
  data: TData;
  createdAt: number;
};
