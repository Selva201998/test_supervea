export interface CalendarActionBlock {
    createdAt: number;
    data: {
        title: string;
        description: string;
        action: string;
        payload: any;
    };
    id: string;
    type: "calendar_action";
}
