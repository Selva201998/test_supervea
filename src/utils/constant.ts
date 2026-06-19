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

export interface FAQItem {
    answer: string;
    question: string;
}

export const FAQS: FAQItem[] = [
    {
        question: "What exactly does Supervea do?",
        answer: `Supervea is an AI Workflow Intelligence platform that helps individuals and organisations streamline work, automate operations, and coordinate tasks across tools, teams, and systems.

Using natural language, users can create intelligent workflows, automate repetitive processes, manage scheduling, coordinate communications, and execute operational tasks through a unified experience.

Supervea transforms fragmented tasks into structured execution while keeping users in control. The platform continuously improves workflow efficiency, reduces operational overhead, and helps teams focus on higher value work.`,
    },
    {
        question: "How is Supervea different from other AI assistants or automation tools?",
        answer: `Supervea goes beyond basic task automation or assistant style interactions.

The platform combines workflow intelligence, operational coordination, intelligent execution, and governed automation within one unified system. Supervea integrates across existing tools and workflows while helping organisations reduce fragmentation and operational complexity.

Key advantages include:
•	Intelligent workflow generation through natural language
•	Unified coordination across tools and systems
•	Workflow governance and approval controls
•	Context aware execution and operational visibility
•	Continuous optimisation and performance improvement

Rather than simply responding to commands, Supervea helps orchestrate how work gets done.`,
    },
    {
        question: "Do I need technical skills to use Supervea?",
        answer: `No.

Supervea is designed to be accessible to both technical and non technical users. Workflows can be created using plain language without coding or complex setup processes. Users can describe what they want to achieve, review generated workflows visually, and publish automations in minutes. The platform is designed to simplify complexity rather than introduce it.`,
    },
    {
        question: "Can Supervea connect with the tools I already use?",
        answer: `Yes.

Supervea integrates with modern productivity, communication, operational, and business platforms to create one coordinated workflow environment.

Supported integrations include:
•	Google Workspace
•	Slack
•	Notion
•	Asana
•	Trello
•	CRM and operational platforms
•	Communication and collaboration tools

Supervea helps unify workflows across disconnected systems without requiring teams to replace their existing tools.`,
    },
    {
        question: "Who benefits most from using Supervea?",
        answer: `Supervea is designed for individuals, operators, teams, and organisations that want to reduce operational friction and improve execution.

This includes:
•	Founders and executives managing complex priorities
•	Teams coordinating workflows across multiple systems
•	Operators automating repeatable business processes
•	Organisations implementing AI enabled operations
•	Professionals seeking greater focus and efficiency

Anyone managing workflows, approvals, projects, communication, or operational coordination can benefit from Supervea.`,
    },
    {
        question: "What kind of tasks and workflows can Supervea manage?",
        answer: `Supervea can coordinate a wide range of operational and workflow driven activities, including:
•	Scheduling and coordination
•	Email summarisation and drafting
•	Approval routing and follow ups
•	Reporting and KPI tracking
•	Workflow automation across systems
•	Operational task orchestration
•	Team coordination and planning
•	Process execution and monitoring

Users can create workflows using natural language and refine them visually before execution.`,
    },
    {
        question: "How much does Supervea cost?",
        answer: `Supervea offers flexible plans for individuals, teams, and enterprises.

The Free Plan provides access to foundational workflow and productivity capabilities with no credit card required. Paid plans unlock additional features including intelligent workflow orchestration, advanced integrations, governance controls, analytics, operational insights, and enterprise capabilities.

Enterprise deployments also include pilot based onboarding and outcome aligned commercial models.`,
    },
    {
        question: "How quickly can I see results after using Supervea?",
        answer: `Most users begin seeing value within the first few days. Supervea quickly reduces operational friction by simplifying scheduling, coordination, repetitive tasks, and workflow management.

As workflows mature and the platform adapts to organisational processes, teams typically experience:
•	Faster execution cycles
•	Reduced manual coordination
•	Improved operational visibility
•	Lower administrative overhead
•	Greater focus and productivity

Over time, the benefits compound as workflows become more intelligent and operational processes become increasingly streamlined.`,
    },
];

export interface BrandLogoProps {
    className?: string;
    height?: string;
    width?: string;
}
