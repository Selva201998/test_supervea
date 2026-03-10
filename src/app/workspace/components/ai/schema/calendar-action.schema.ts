export type CalendarActionBlock = {
  id: string;
  type: "calendar_action";
  createdAt: number;
  data: {
    title: string;
    description: string;
    action: string;
    payload: any;
  };
};
