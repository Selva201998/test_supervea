"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import type React from "react";
import { useEffect, useState } from "react";

interface Slide {
    description: string;
    id: string;
    image: string;
    title: string;
}

const slides: Slide[] = [
    {
        id: "opening",
        image: "/assets/Opening.png",
        title: "Seamless Entry",
        description: "A distraction-free startup experience.",
    },
    {
        id: "pref",
        image: "/assets/JoiningPref.png",
        title: "Preferences",
        description: "Set your tone and connected tools.",
    },
    {
        id: "conf",
        image: "/assets/JoiningConf.jpeg",
        title: "Configuration",
        description: "Review your setup before launch.",
    },
    {
        id: "main",
        image: "/assets/MainPage.png",
        title: "Dashboard",
        description: "Your daily focus and smart suggestions.",
    },
    {
        id: "agent",
        image: "/assets/Agent.jpeg",
        title: "AI Assistant",
        description: "Chat with Supervea and get things done.",
    },
    {
        id: "tasks",
        image: "/assets/Smart.png",
        title: "Smart Tasks",
        description: "AI-prioritized to-do lists.",
    },
    {
        id: "cal",
        image: "/assets/Calendar.png",
        title: "Calendar",
        description: "Auto-scheduled focus blocks.",
    },
    {
        id: "insights",
        image: "/assets/Insights.png",
        title: "Insights",
        description: "Weekly productivity analytics.",
    },
];

export default function AppShowcase(): React.JSX.Element {
    const [activeTab, setActiveTab] = useState<number>(0);
    const slideDuration = 4.5;

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveTab((prev) => (prev + 1) % slides.length);
        }, slideDuration * 1000);
        return () => clearInterval(interval);
    }, []);

    const currentSlide: Slide = slides[activeTab];

    return (
        <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-transparent py-10">
            <div aria-hidden="true" className="hidden">
                {slides.map((slide) => (
                    <Image alt={slide.title} height={450} key={slide.id} priority src={slide.image} width={210} />
                ))}
            </div>

            <div className="container relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center gap-8 px-4 md:flex-row">
                {/* LEFT SIDE: unchanged */}
                <div className="max-w-xs flex-1 space-y-6 text-center md:text-left">
                    <div className="relative h-[100px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-2"
                                exit={{ opacity: 0, y: -10 }}
                                initial={{ opacity: 0, y: 10 }}
                                key={activeTab}
                                transition={{ duration: 0.3 }}
                            >
                                <h2 className="font-bold font-mono text-3xl text-black tracking-tighter">
                                    {currentSlide.title}
                                </h2>
                                <p className="font-light font-mono text-gray-500 text-lg leading-snug">
                                    {currentSlide.description}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* PROGRESS BAR: unchanged */}
                    <div className="relative h-1 w-full overflow-hidden rounded-full bg-black/5">
                        <motion.div
                            animate={{ width: "100%" }}
                            className="absolute top-0 left-0 h-full bg-black"
                            initial={{ width: "0%" }}
                            key={`progress-${activeTab}`}
                            transition={{ duration: slideDuration, ease: "linear" }}
                        />
                    </div>

                    {/* NAVIGATION DOTS: unchanged */}
                    <div className="flex justify-center gap-1.5 md:justify-start">
                        {slides.map((_, idx) => (
                            <button
                                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                                    idx === activeTab ? "bg-black" : "bg-black/10"
                                }`}
                                key={idx}
                                onClick={() => setActiveTab(idx)}
                            />
                        ))}
                    </div>
                </div>

                {/* RIGHT SIDE: Phone mockup */}
                <div className="relative flex-shrink-0 scale-90 md:scale-100">
                    <div className="relative h-[450px] w-[210px] overflow-hidden rounded-[2.2rem] bg-black shadow-xl ring-1 ring-black/5">
                        <AnimatePresence initial={false} mode="popLayout">
                            <motion.div
                                animate={{ x: "0%" }}
                                className="absolute inset-0 h-full w-full"
                                exit={{ x: "-25%", opacity: 0.5 }}
                                initial={{ x: "100%" }}
                                key={activeTab}
                                transition={{ type: "spring", stiffness: 250, damping: 30 }}
                            >
                                <Image
                                    alt={currentSlide.title}
                                    className="object-cover"
                                    fill
                                    sizes="210px"
                                    src={currentSlide.image}
                                />
                            </motion.div>
                        </AnimatePresence>
                        <SwipeHandIndicator key={`hand-${activeTab}`} />
                    </div>
                    <div className="pointer-events-none absolute -bottom-6 left-1/2 h-[20px] w-[140px] -translate-x-1/2 rounded-full bg-black/10 opacity-50 blur-xl" />
                </div>
            </div>
        </section>
    );
}

// SwipeHandIndicator: completely unchanged
function SwipeHandIndicator(): React.JSX.Element {
    return (
        <motion.div
            animate={{
                opacity: [0, 1, 1, 0],
                x: [40, 40, -40, -40],
                y: [60, 60, 40, 40],
                scale: [0.8, 1, 1, 0.8],
            }}
            className="pointer-events-none absolute top-1/2 left-1/2 z-50"
            initial={{ opacity: 0, x: 40, y: 60 }}
            transition={{
                duration: 4.5,
                times: [0, 0.1, 0.9, 1],
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY,
            }}
        >
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/20 shadow-lg backdrop-blur-md">
                <div className="h-4 w-4 rounded-full bg-white" />
            </div>
        </motion.div>
    );
}
