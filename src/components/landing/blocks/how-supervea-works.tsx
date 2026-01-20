/** biome-ignore-all lint/a11y/noStaticElementInteractions: Strictly needs interaction */
"use client";
import { ChartNoAxesCombined, Goal, HandHelping, HeartHandshake, Unplug, UserCog, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";
import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import PageTitle from "@/components/common/page-title";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import SectionBadge from "./section-badge";

const SwitchDuration = 4000; // 4 seconds

const MainContent = ({ textContentIndex }: { textContentIndex: number }) => {
    return (
        <Container animation="fadeLeft" className="flex h-[350px] flex-col justify-start">
            <AnimatePresence mode="wait">
                <motion.div
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col justify-center"
                    exit={{ opacity: 0, y: -20 }}
                    initial={{ opacity: 0, y: 20 }}
                    key={textContentIndex}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                    {textContents[textContentIndex].comp}
                </motion.div>
            </AnimatePresence>
        </Container>
    );
};

const TextContent1 = () => {
    return (
        <>
            <h2 className="max-w-xl font-medium text-2xl lg:text-3xl">Connect</h2>
            <div className="mt-4">
                <p className="font-medium">Plug into the tools you already use in minutes.</p>
                <p className="text-sm">
                    Sign up and securely connect Supervea to your email, calendar, and work tools like Google Workspace,
                    Slack, Notion, Pipedrive, and more.
                </p>
                <p className="mt-3 font-medium">No setup headaches. No workflow disruption. Just instant context..</p>
                <p className="text-sm">
                    Supervea learns how you work; your meetings, priorities, preferences, and patterns, so it can
                    support you intelligently from day one.
                </p>
            </div>
        </>
    );
};

const TextContent2 = () => {
    return (
        <>
            <h2 className="max-w-xl font-medium text-2xl lg:text-3xl">Understands You</h2>
            <div className="mt-4">
                <p className="font-medium">Supervea learns your world, not just your tasks.</p>
                <p className="text-sm">Once connected, Supervea continuously understands:</p>
                <ul className="font-medium text-sm">
                    <li className="ml-4 list-disc">What matters most this week</li>
                    <li className="ml-4 list-disc">Where your time is going</li>
                    <li className="ml-4 list-disc">What’s urgent, important, or blocking progress</li>
                </ul>
                <p className="mt-3 font-medium text-sm">
                    It analyses emails, calendars, projects, and conversations to build a real-time picture of your
                    workload.
                </p>
                <p className="text-sm">
                    This is where Supervea becomes your virtual executive assistant and not a generic AI.
                </p>
            </div>
        </>
    );
};

const TextContent3 = () => {
    return (
        <>
            <h2 className="max-w-xl font-medium text-2xl lg:text-3xl">Delegates</h2>
            <div className="mt-4">
                <p className="font-medium">Ask naturally by voice or text.</p>
                <p className="text-sm">Simply tell Supervea what you need:</p>
                <ul className="font-medium text-sm">
                    <li className="ml-4 list-disc">“Schedule this across time zones”</li>
                    <li className="ml-4 list-disc">“Handle this email thread”</li>
                    <li className="ml-4 list-disc">“Plan my travel for next week”</li>
                    <li className="ml-4 list-disc">“Turn this message into tasks”</li>
                    <li className="ml-4 list-disc">“Coordinate meals for the team”</li>
                </ul>
                <p className="mt-3 font-medium text-sm">No forms. No switching apps. No micromanaging.</p>
                <p className="text-sm">
                    Supervea handles the execution across your tools while keeping you in control.
                </p>
            </div>
        </>
    );
};

const TextContent4 = () => {
    return (
        <>
            <h2 className="max-w-xl font-medium text-2xl lg:text-3xl">Acts Fast</h2>
            <div className="mt-4">
                <p>Supervea does the work for you.</p>
                <ul className="mt-2 font-medium text-sm">
                    <li className="ml-4 list-disc">Drafts and sends emails in your voice</li>
                    <li className="ml-4 list-disc">Resolves calendar conflicts and schedules meetings</li>
                    <li className="ml-4 list-disc">Books travel and automates expense tracking</li>
                    <li className="ml-4 list-disc">Converts messages into tasks and workflows</li>
                    <li className="ml-4 list-disc">Coordinates meals, approvals, and follow-ups</li>
                </ul>
                <p className="mt-3 text-sm">
                    All actions respect your preferences, policies, and permissions, quietly removing admin friction and
                    blockers in the background.
                </p>
            </div>
        </>
    );
};

const TextContent5 = () => {
    return (
        <>
            <h2 className="max-w-xl font-medium text-2xl lg:text-3xl">Guides</h2>
            <div className="mt-4">
                <p className="font-medium">Stay one step ahead with smart insights.</p>
                <p className="text-sm">Beyond execution, Supervea helps you think clearly:</p>
                <ul className="mt-2 font-medium text-sm">
                    <li className="ml-4 list-disc">Highlights priorities and KPIs</li>
                    <li className="ml-4 list-disc">Surfaces risks, delays, or overload</li>
                    <li className="ml-4 list-disc">Suggests next best actions</li>
                    <li className="ml-4 list-disc">Keeps you focused on what moves the needle</li>
                </ul>
                <p className="mt-3 text-sm">
                    You’re never guessing what to do next, Supervea keeps your day aligned and intentional.
                </p>
            </div>
        </>
    );
};

const TextContent6 = () => {
    return (
        <>
            <h2 className="max-w-xl font-medium text-2xl lg:text-3xl">Improves</h2>
            <div className="mt-4">
                <p className="font-medium">Gets better the more you use it.</p>
                <p className="text-sm">Every interaction helps Supervea refine how it supports you:</p>
                <ul className="mt-2 font-medium text-sm">
                    <li className="ml-4 list-disc">Learns your communication style</li>
                    <li className="ml-4 list-disc">Adapts to changing schedules and goals</li>
                    <li className="ml-4 list-disc">Anticipates needs before they become problems</li>
                </ul>
                <p className="mt-3 text-sm">
                    Over time, you reclaim up to 3+ hours per week, reduce admin by up to 50%, and consistently achieve
                    more of your weekly goals with less stress and frustration.
                </p>
            </div>
        </>
    );
};

const TextContent7 = () => {
    return (
        <>
            <h2 className="max-w-xl font-medium text-2xl lg:text-3xl">The Result</h2>
            <div className="mt-4">
                <p className="font-medium">Less Noise. More Clarity. Real Momentum.</p>
                <p className="text-sm">Supervea works quietly in the background, so you can:</p>
                <ul className="mt-2 font-medium text-sm">
                    <li className="ml-4 list-disc">Lead with focus</li>
                    <li className="ml-4 list-disc">Decide faster</li>
                    <li className="ml-4 list-disc">Stay organised</li>
                    <li className="ml-4 list-disc">Feel in control, even when things change</li>
                </ul>
                <p className="mt-3 text-sm">
                    No busywork. No overwhelm. Just a smarter way to work with an AI executive assistant that truly
                    understands you.
                </p>
                <p className="mt-3 font-medium text-sm">Start free. No credit card required.</p>
            </div>
        </>
    );
};

const textContents = [
    {
        comp: <TextContent1 />,
        key: "text-content-1",
        img: "/assets/layout1.jpg",
        icon: <Unplug />,
        className: "object-top",
    },
    {
        comp: <TextContent2 />,
        key: "text-content-2",
        img: "/assets/layout2.jpg",
        icon: <HeartHandshake />,
        className: "object-top",
    },
    {
        comp: <TextContent3 />,
        key: "text-content-3",
        img: "/assets/layout3.jpg",
        icon: <UserCog />,
        className: "object-top",
    },
    {
        comp: <TextContent4 />,
        key: "text-content-4",
        img: "/assets/layout4.jpg",
        icon: <Zap />,
        className: "object-top-left",
    },
    {
        comp: <TextContent5 />,
        key: "text-content-5",
        img: "/assets/layout5.jpg",
        icon: <HandHelping />,
        className: "object-top-left",
    },
    {
        comp: <TextContent6 />,
        key: "text-content-6",
        img: "/assets/layout6.jpg",
        icon: <ChartNoAxesCombined />,
        className: "object-top-left",
    },
    {
        comp: <TextContent7 />,
        key: "text-content-7",
        img: "/assets/layout3.jpg",
        icon: <Goal />,
        className: "object-top",
    },
];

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

const Indicators = ({
    textContentIndex,
    setTextContentIndex,
}: {
    textContentIndex: number;
    setTextContentIndex: Dispatch<SetStateAction<number>>;
}) => {
    return (
        <div className="mt-8 flex gap-2">
            {textContents.map((_, index) => (
                <Button
                    aria-label={`Go to slide ${index + 1}`}
                    className={cn(
                        "flex h-6 items-center justify-center rounded-full p-1 transition-all duration-300 md:h-10 lg:h-10 xl:h-10",
                        index === textContentIndex
                            ? "w-10 bg-secondary md:w-14 lg:w-14 xl:w-14"
                            : "w-6 text-gray-600 hover:bg-primary/40 md:w-10 lg:w-10 xl:w-10"
                    )}
                    key={_.key}
                    onClick={() => setTextContentIndex(index)}
                    type="button"
                    variant={"outline"}
                >
                    {textContents[index].icon}
                </Button>
            ))}
        </div>
    );
};

const Sections = () => {
    const [textContentIndex, setTextContentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            if (!isPaused) {
                setTextContentIndex((prevIndex) => (prevIndex + 1) % textContents.length);
            }
        }, SwitchDuration);
        return () => clearInterval(interval);
    }, [isPaused]);

    return (
        <section className="py-16">
            <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
                <Container
                    animation="blurIn"
                    className="mask-b-from-70% mask-b-to-100% relative flex h-[350px] flex-col justify-start rounded-2xl"
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col justify-center"
                            exit={{ opacity: 0 }}
                            initial={{ opacity: 0 }}
                            key={textContentIndex}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                        >
                            <Image
                                alt="Layout img"
                                className={cn(
                                    "rounded-2xl border object-cover shadow-2xl",
                                    textContents[textContentIndex].className
                                )}
                                fill={true}
                                src={textContents[textContentIndex].img}
                            />
                        </motion.div>
                    </AnimatePresence>
                </Container>
                {/* biome-ignore lint/a11y/noNoninteractiveElementInteractions: Strictly needs interation */}
                <div
                    className="flex flex-col gap-8"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <MainContent textContentIndex={textContentIndex} />
                </div>
            </div>
            <div className="mx-auto mt-6 flex justify-center">
                <Indicators setTextContentIndex={setTextContentIndex} textContentIndex={textContentIndex} />
            </div>
        </section>
    );
};
