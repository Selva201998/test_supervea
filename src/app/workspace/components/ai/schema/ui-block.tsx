// app/workspace/components/ai/schema/ui-block.ts

export type UIBlockType =
  | "task_list"
  | "summary"
  | "focus_list"
  | "info"
  | "error";

export type UIBlockBase<TType extends UIBlockType, TData> = {
  id: string;
  type: TType;
  data: TData;
  createdAt: number;
};
