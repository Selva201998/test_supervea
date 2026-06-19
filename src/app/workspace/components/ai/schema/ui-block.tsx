export type UIBlockType = "task_list" | "summary" | "focus_list" | "info" | "CalendarActionBlock" | "error";

export interface UIBlockBase<TType extends UIBlockType, TData> {
    createdAt: number;
    data: TData;
    id: string;
    type: TType;
}
