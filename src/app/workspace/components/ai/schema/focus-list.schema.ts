// focus-list.schema.ts

export type FocusItem = {
  id: string;
  label: string;
  priority: "high" | "medium" | "low";
};

export type FocusListData = {
  items: FocusItem[];
};

export type FocusListBlock = UIBlockBase<"focus_list", FocusListData>;
