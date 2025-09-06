export const VALIDATION = {
    PASSWORD_MIN_LENGTH: 8,
    USERNAME_MIN_LENGTH: 3,
    USERNAME_MAX_LENGTH: 20,
    NAME_MAX_LENGTH: 50,
    BIO_MAX_LENGTH: 500,
    MESSAGE_MAX_LENGTH: 1000,
    SLUG_MAX_LENGTH: 100,
} as const;

export const LOCALES = {
    EN: "en",
    ES: "es",
    FR: "fr",
    DE: "de",
} as const;

export const DEFAULT_PORT = 3000;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const DEFAULT_LOCALE = LOCALES.EN;

export const ERROR_MESSAGES = {
    GENERIC: "Something went wrong. Please try again.",
    NETWORK: "Network error. Please check your connection.",
    UNAUTHORIZED: "You are not authorized to perform this action.",
    FORBIDDEN: "Access denied.",
    NOT_FOUND: "The requested resource was not found.",
    VALIDATION: "Please check your input and try again.",
    SERVER: "Server error. Please try again later.",
} as const;

export const PAGINATION = {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100,
} as const;
