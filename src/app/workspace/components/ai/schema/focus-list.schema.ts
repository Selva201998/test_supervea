// focus-list.schema.ts

export interface FocusItem {
    id: string;
    label: string;
    priority: "high" | "medium" | "low";
}

export interface FocusListData {
    items: FocusItem[];
}

export type FocusListBlock = UIBlockBase<"focus_list", FocusListData>;
