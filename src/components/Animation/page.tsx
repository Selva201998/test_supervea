"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";

type Slide = {
  id: string;
  image: string;
  title: string;
  description: string;
};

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
    <section className="relative w-full py-10 flex flex-col items-center justify-center overflow-hidden bg-transparent">
      <div className="hidden" aria-hidden="true">
        {slides.map((slide) => (
          <Image
            key={slide.id}
            src={slide.image}
            alt={slide.title}
            width={210}
            height={450}
            priority
          />
        ))}
      </div>

      <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-8 relative z-10 max-w-4xl px-4">
        {/* LEFT SIDE: unchanged */}
        <div className="flex-1 text-center md:text-left space-y-6 max-w-xs">
          <div className="h-[100px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-2"
              >
                <h2 className="font-mono text-3xl font-bold text-black tracking-tighter">
                  {currentSlide.title}
                </h2>
                <p className="font-mono text-lg text-gray-500 font-light leading-snug">
                  {currentSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* PROGRESS BAR: unchanged */}
          <div className="w-full bg-black/5 h-1 rounded-full overflow-hidden relative">
            <motion.div
              key={`progress-${activeTab}`}
              className="absolute top-0 left-0 h-full bg-black"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: slideDuration, ease: "linear" }}
            />
          </div>

          {/* NAVIGATION DOTS: unchanged */}
          <div className="flex gap-1.5 justify-center md:justify-start">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  idx === activeTab ? "bg-black" : "bg-black/10"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: Phone mockup */}
        <div className="relative flex-shrink-0 scale-90 md:scale-100">
          <div className="relative w-[210px] h-[450px] rounded-[2.2rem] overflow-hidden shadow-xl ring-1 ring-black/5 bg-black">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ x: "100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "-25%", opacity: 0.5 }}
                transition={{ type: "spring", stiffness: 250, damping: 30 }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  fill
                  className="object-cover"
                  sizes="210px"
                />
              </motion.div>
            </AnimatePresence>
            <SwipeHandIndicator key={`hand-${activeTab}`} />
          </div>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[140px] h-[20px] bg-black/10 blur-xl rounded-full opacity-50 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}

// SwipeHandIndicator: completely unchanged
function SwipeHandIndicator(): React.JSX.Element {
  return (
    <motion.div
      className="absolute z-50 pointer-events-none top-1/2 left-1/2"
      initial={{ opacity: 0, x: 40, y: 60 }}
      animate={{
        opacity: [0, 1, 1, 0],
        x: [40, 40, -40, -40],
        y: [60, 60, 40, 40],
        scale: [0.8, 1, 1, 0.8],
      }}
      transition={{
        duration: 4.5,
        times: [0, 0.1, 0.9, 1],
        ease: "easeInOut",
        repeat: Infinity,
      }}
    >
      <div className="w-8 h-8 bg-white/20 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center shadow-lg">
        <div className="w-4 h-4 bg-white rounded-full" />
      </div>
    </motion.div>
  );
}
