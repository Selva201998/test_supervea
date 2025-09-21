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

export type FAQItem = {
    question: string;
    answer: string;
};

export const FAQS: FAQItem[] = [
    {
        question: "What problem does this platform solve for small businesses?",
        answer: "Running a small business often means juggling too many manual, time-consuming tasks. Our platform automates trade operations—so you save time, reduce errors, and focus on growing your business.",
    },
    {
        question: "Do I need technical expertise to use it?",
        answer: "Not at all. The system is built for simplicity. If you can send an email or use a messaging app, you’ll find it intuitive. No coding or technical training required.",
    },
    {
        question: "How does this make trade faster and easier?",
        answer: "We replace outdated manual methods with smart digital workflows—streamlining orders, payments, scheduling, and follow-ups. This cuts delays, avoids duplication, and keeps everything in one place.",
    },
    {
        question: "Is my data secure?",
        answer: "Yes. Your business data is encrypted end-to-end and stored securely. We follow industry-standard compliance practices to ensure your trade operations remain private and protected.",
    },
    {
        question: "Can I integrate this with tools I already use?",
        answer: "Absolutely. Our platform connects with common tools like email, calendars, and payment gateways. You can plug it into your current setup instead of starting from scratch.",
    },
    {
        question: "What does it cost to get started?",
        answer: "We offer a free plan with core features so you can try it risk-free. Paid plans unlock advanced capabilities for growing businesses, but you can scale at your own pace.",
    },
];
