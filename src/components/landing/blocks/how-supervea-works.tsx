"use client";
import { ChartNoAxesCombined, Goal, HandHelping, HeartHandshake, Unplug, UserCog, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import PageTitle from "@/components/common/page-title";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import SectionBadge from "./section-badge";

const SwitchDuration = 6000;

const SlideContent = ({
    title,
    tagline,
    lead,
    body,
    bullets,
    closing,
    icon,
}: {
    title: string;
    tagline: string;
    lead?: string;
    body?: string;
    bullets?: string[];
    closing?: string;
    icon: React.ReactNode;
}) => (
    <div className="flex flex-col gap-5">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 font-medium text-gray-400 text-xs uppercase tracking-widest shadow-sm">
            {icon}
            <span>{title}</span>
        </span>
        <p className="font-medium font-serif text-2xl text-black italic leading-snug tracking-tight lg:text-3xl">
            "{tagline}"
        </p>
        <div className="h-px w-10 bg-gray-300" />
        <div className="flex flex-col gap-3 text-black text-sm leading-relaxed">
            {lead && <p className="font-semibold text-black">{lead}</p>}
            {body && <p>{body}</p>}
            {bullets && (
                <ul className="flex flex-col gap-1.5 pl-1">
                    {bullets.map((b) => (
                        <li className="flex items-start gap-2" key={b}>
                            <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400" />
                            <span>{b}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
        {closing && (
            <p className="border-gray-200 border-l-2 pl-4 font-medium text-black text-sm leading-relaxed">{closing}</p>
        )}
    </div>
);

const slides = [
    {
        title: "Connect",
        tagline: "Plug in once. Work smarter forever.",
        lead: "Connect Supervea to your tools in minutes.",
        body: "Sign up and securely link your email, calendar, and apps , Google Workspace, Slack, Notion, Pipedrive, and more.",
        bullets: [
            "No setup headaches or workflow disruption",
            "Instant context from day one",
            "Learns your meetings, priorities, and patterns",
        ],
        closing: "Most users are fully connected and operational within 10 minutes , no IT support needed.",
        img: "/assets/app-connect-light.png",
        icon: <Unplug size={14} />,
        objectPosition: "top center",
    },
    {
        title: "Understands You",
        tagline: "It learns your world, not just your tasks.",
        lead: "Supervea builds a real-time picture of your workload.",
        bullets: [
            "What matters most this week",
            "Where your time is going",
            "What's urgent, important, or blocking progress",
        ],
        body: "It analyses emails, calendars, projects, and conversations continuously.",
        closing: "This is where Supervea becomes your AI Workflow Intelligence layer , not a generic AI.",
        img: "/assets/app-config-light.png",
        icon: <HeartHandshake size={14} />,
        objectPosition: "top center",
    },
    {
        title: "Delegates",
        tagline: "Just say what you need , it handles the rest.",
        lead: "Ask naturally by voice or text.",
        bullets: [
            "Schedule this across time zones",
            "Handle this email thread",
            "Plan my travel for next week",
            "Turn this message into tasks",
            "Coordinate meals for the team",
        ],
        closing:
            "No forms. No switching apps. No micromanaging. Supervea handles execution across all your tools while keeping you in control.",
        img: "/assets/app-chat-light.png",
        icon: <UserCog size={14} />,
        objectPosition: "top left",
    },
    {
        title: "Acts Fast",
        tagline: "Real actions, taken on your behalf.",
        lead: "Supervea does the work for you , immediately.",
        bullets: [
            "Drafts and sends emails in your voice",
            "Resolves calendar conflicts and schedules meetings",
            "Books travel and automates expense tracking",
            "Converts messages into tasks and workflows",
            "Coordinates meals, approvals, and follow-ups",
        ],
        closing:
            "All actions respect your preferences, policies, and permissions , quietly removing admin friction in the background.",
        img: "/assets/app-task-light.png",
        icon: <Zap size={14} />,
        objectPosition: "top center",
    },
    {
        title: "Guides",
        tagline: "Stay one step ahead with smart insights.",
        lead: "Beyond execution, Supervea helps you think clearly.",
        bullets: [
            "Highlights priorities and KPIs at a glance",
            "Surfaces risks, delays, or overload early",
            "Suggests next best actions proactively",
            "Keeps you focused on what moves the needle",
        ],
        closing: "You're never guessing what to do next , Supervea keeps your day aligned and intentional.",
        img: "/assets/app-calender-light.png",
        icon: <HandHelping size={14} />,
        objectPosition: "top center",
    },
    {
        title: "Improves",
        tagline: "Gets smarter every single day.",
        lead: "Every interaction refines how Supervea supports you.",
        bullets: [
            "Learns your communication style over time",
            "Adapts to changing schedules and goals",
            "Anticipates needs before they become problems",
        ],
        body: "Reclaim up to 3+ hours per week and reduce admin overhead by up to 50%.",
        closing:
            "The longer you use Supervea, the more precisely it fits the way you work , like a great assistant who already knows what you need.",
        img: "/assets/app-insight-light.png",
        icon: <ChartNoAxesCombined size={14} />,
        objectPosition: "top center",
    },
    {
        title: "The Result",
        tagline: "Less noise. More clarity. Real momentum.",
        lead: "Supervea works quietly in the background, so you can:",
        bullets: [
            "Lead with focus and intention",
            "Decide faster with better context",
            "Stay organised without the overhead",
            "Feel in control, even when things change",
        ],
        closing:
            "No busywork. No overwhelm. Just a smarter way to work , with AI Workflow Intelligence that truly understands you. Start free, no credit card required.",
        img: "/assets/app-dashboard-light.png",
        icon: <Goal size={14} />,
        objectPosition: "top center",
    },
];

const ImagePreloader = () => (
    <div aria-hidden="true" className="hidden">
        {slides.map((s, i) => (
            <Image
                alt={s.title}
                height={520}
                key={s.img}
                loading={i === 0 ? "eager" : "lazy"}
                src={s.img}
                width={260}
            />
        ))}
    </div>
);

const Indicators = ({
    textContentIndex,
    setTextContentIndex,
}: {
    textContentIndex: number;
    setTextContentIndex: Dispatch<SetStateAction<number>>;
}) => (
    <div className="mt-8 flex gap-2">
        {slides.map((slide, index) => (
            <Button
                aria-label={`Go to slide ${index + 1}`}
                className={cn(
                    "flex h-6 items-center justify-center rounded-full p-1 transition-all duration-300 md:h-10 lg:h-10",
                    index === textContentIndex
                        ? "w-10 bg-secondary md:w-14 lg:w-14"
                        : "w-6 text-gray-600 hover:bg-primary/40 md:w-10 lg:w-10"
                )}
                key={slide.title}
                onClick={() => setTextContentIndex(index)}
                type="button"
                variant="outline"
            >
                {slide.icon}
            </Button>
        ))}
    </div>
);

const Sections = () => {
    const [idx, setIdx] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            if (!isPaused) {
                setIdx((prev) => (prev + 1) % slides.length);
            }
        }, SwitchDuration);
        return () => clearInterval(interval);
    }, [isPaused]);

    const slide = slides[idx];

    return (
        <section className="py-8 lg:py-20">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 md:flex-row md:items-start">
                {/* ── Col 1: Phone Mockup ── */}
                <div className="flex w-full justify-center md:w-5/12 md:justify-end">
                    <ImagePreloader />

                    {/* Static phone frame — only the screen crossfades, so the device never jumps */}
                    <div className="relative w-full max-w-[260px] rounded-[3rem] bg-neutral-900 p-2 shadow-[0_0_0_1px_rgba(0,0,0,0.1),0_20px_50px_-12px_rgba(0,0,0,0.3)] ring-1 ring-white/10">
                        <div
                            className="relative overflow-hidden rounded-[2.5rem] bg-white ring-1 ring-white/5"
                            style={{ aspectRatio: "1206 / 2622" }}
                        >
                            <AnimatePresence>
                                <motion.div
                                    animate={{ opacity: 1 }}
                                    className="absolute inset-0"
                                    exit={{ opacity: 0 }}
                                    initial={{ opacity: 0 }}
                                    key={idx}
                                    transition={{ duration: 0.5, ease: "easeInOut" }}
                                >
                                    <Image
                                        alt={`${slide.title} screen`}
                                        className="object-cover"
                                        fill
                                        sizes="(max-width: 768px) 80vw, 260px"
                                        src={slide.img}
                                        style={{ objectPosition: slide.objectPosition }}
                                    />
                                </motion.div>
                            </AnimatePresence>
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50" />
                        </div>
                    </div>
                </div>

                {/* ── Col 2: Description ── */}
                <div
                    className="flex w-full flex-col md:w-7/12 md:pl-12"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full max-w-sm pt-4"
                            exit={{ opacity: 0, y: -12 }}
                            initial={{ opacity: 0, y: 12 }}
                            key={idx}
                            transition={{ duration: 0.4 }}
                        >
                            <SlideContent
                                body={slide.body}
                                bullets={slide.bullets}
                                closing={slide.closing}
                                icon={slide.icon}
                                lead={slide.lead}
                                tagline={slide.tagline}
                                title={slide.title}
                            />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            <div className="mx-auto mt-10 flex justify-center lg:mt-16">
                <Indicators setTextContentIndex={setIdx} textContentIndex={idx} />
            </div>
        </section>
    );
};

export default function HowSuperveaWorks() {
    return (
        <MaxWidthWrapper className="relative border-r border-l py-6 lg:py-16">
            <div className="mb-4 flex justify-center">
                <SectionBadge title="Platform" />
            </div>
            <PageTitle title="How Supervea Works" />
            <p className="mt-3 text-center opacity-75">
                Built for real execution accountability with every task owned, tracked, and completed.
            </p>
            <Sections />
        </MaxWidthWrapper>
    );
}
