export interface SummaryData {
    content: string;
    title?: string;
}

export type SummaryBlock = UIBlockBase<"summary", SummaryData>;
