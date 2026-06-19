export interface ErrorData {
    message: string;
    recoverable?: boolean;
}

export type ErrorBlock = UIBlockBase<"error", ErrorData>;
