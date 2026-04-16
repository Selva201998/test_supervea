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
        question: "What exactly does Supervea do?",
        answer: "Supervea is an AI-powered virtual executive assistant that intelligently manages your admin, coordination, and scheduling tasks. It handles emails, travel planning, project organization, and reminders through simple natural language commands. Acting as your smart co-pilot, Supervea learns your work habits, anticipates needs, and automates repetitive actions. It operates quietly in the background to keep your day organized and stress-free. You stay in complete control while Supervea reduces your workload. By turning fragmented tasks into structured outcomes, it helps you save time and increase productivity every week.",
    },
    {
        question: "How is Supervea different from other AI assistants or tools?",
        answer: `Supervea is not just a digital helper — it’s a strategic partner built to enhance your efficiency and decision-making. While other assistants only perform basic tasks, Supervea integrates with your existing tools such as Google Workspace, Notion, Slack, and Pipedrive. It understands context and executes commands like “Plan my client visit next Friday” or “Summarize unread emails.”

Key advantages include:
•	Learns and adapts to your workflow patterns.
•	Provides proactive insights and smart reminders.
•	Centralizes work across all tools for better control.`,
    },
    {
        question: "Do I need technical skills to use Supervea?",
        answer: "Not at all. Supervea is designed for anyone who values simplicity and productivity, regardless of technical expertise. You can start in less than 3 minutes — no installation or setup hassle. Commands can be given by voice or text, and Supervea understands natural language just like a real assistant. The clean interface makes it easy to use on both desktop and mobile. Over time, it learns your preferences and becomes even more intuitive. No training or configuration is required — simply connect, command, and relax.",
    },
    {
        question: "Can Supervea connect with the tools I already use?",
        answer: `Yes, Supervea integrates seamlessly with all your favorite productivity platforms. It syncs your data automatically and brings everything into a unified dashboard.
Supported tools include:
•	Google Workspace (Gmail, Calendar, Meet)
•	Slack for communication
•	Notion, Asana, and Trello for project management`,
    },
    {
        question: "How secure is my data with Supervea?",
        answer: "Your data security and privacy are our top priorities. Supervea uses AES-256 encryption, secure APIs, and adheres to international compliance standards like GDPR and SOC 2. You have complete control over what information is shared and can revoke access anytime. No data is ever sold or shared with third parties. All sensitive details — including emails, travel information, and preferences — are end-to-end encrypted. We also run regular audits and AI safety checks to ensure maximum protection.",
    },
    {
        question: "Who benefits most from using Supervea?",
        answer: `Supervea is built for professionals and teams who want to save time and focus on high-impact work.
It’s especially useful for:
•	Executives & Entrepreneurs: Manage multiple projects and make faster decisions.
•	Executive Assistants: Automate repetitive admin work and amplify strategic value.
•	Consultants & Professionals: Stay organized and achieve work-life balance.
Essentially, if you manage people, projects, or deadlines, Supervea helps you streamline your day.`,
    },
    {
        question: "What kind of tasks can I delegate to Supervea?",
        answer: `Supervea can take care of a wide variety of repetitive or time-consuming tasks, including:
•	Summarizing and drafting emails.
•	Scheduling meetings and managing follow-ups.
•	Booking travel and automating expense reports.
•	Tracking KPIs and progress across multiple tools.
•	Planning team meals or coordinating logistics.
You can even say commands like “Plan my team’s lunch on Friday near the office” — Supervea executes instantly. It learns your preferences to make each interaction faster and smarter.`,
    },
    {
        question: "How much does Supervea cost?",
        answer: "You can start using Supervea for free — no credit card required. The Free Plan includes essential productivity and automation tools. Paid plans unlock additional features such as workflow analytics, deeper integrations, and premium support. Pricing is transparent, with no hidden costs or contracts. You can upgrade, pause, or cancel anytime with a single click. Most users recover their investment within weeks through saved hours and higher productivity.",
    },
    {
        question: "How quickly can I see results after using Supervea?",
        answer: "You’ll notice results almost immediately — typically within the first week of use. Supervea helps reduce email clutter, simplifies scheduling, and keeps your projects on track. Users report saving up to 5 hours per week and achieving up to 80% of their weekly goals more consistently. As Supervea learns from your workflow, it becomes more personalized and efficient. Over time, you’ll experience smoother operations, better focus, and less decision fatigue.",
    },
    {
        question: "What happens if I stop using Supervea?",
        answer: "If you ever decide to pause or cancel your plan, your data remains safe and easily exportable. You can resume your account anytime without losing your preferences, settings, or AI learning history. There are no penalties or hidden fees for stopping your subscription. Even after cancellation, your encrypted data remains protected under our security framework. You’re always in full control of your information.",
    },
];

export type BrandLogoProps = {
    className?: string;
    height?: string;
    width?: string;
};
