"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const VisionMission = () => {
    return <ToggleVisionMission />;
};

const ToggleVisionMission = () => {
    const [selected, setSelected] = useState("0");

    const handleSwitch = (value: string) => {
        setSelected(value);
    };

    return (
        <section className="border-t border-b bg-secondary py-8 md:py-8">
            <div className="mx-auto max-w-3xl px-8 lg:px-0">
                <div className={cn("relative z-1 flex w-fit border-b bg-transparent")}>
                    {/* Vision */}
                    <button
                        className={cn(
                            "relative z-1 h-10 w-fit flex-shrink-0 rounded-md px-3 font-medium text-black transition-colors dark:text-white"
                        )}
                        onClick={() => handleSwitch("0")}
                        type="button"
                    >
                        {selected === "0" && (
                            <motion.span
                                className="absolute inset-0"
                                layoutId="switch"
                                style={{ borderBottom: "1px solid black" }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        )}
                        <span className="relative">Our Vision</span>
                    </button>

                    <button
                        className={cn(
                            "relative z-1 h-10 w-fit flex-shrink-0 rounded-md px-3 font-medium text-black transition-colors dark:text-white"
                        )}
                        onClick={() => handleSwitch("1")}
                        type="button"
                    >
                        {selected === "1" && (
                            <motion.span
                                className="absolute inset-0"
                                layoutId="switch"
                                style={{ borderBottom: "1px solid black" }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        )}
                        <span className="relative flex items-center gap-2">Our Mission</span>
                    </button>
                </div>

                {/* Content */}
                <div className="py-2">
                    {selected === "0" ? (
                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                            A world that embraces a harmonious relationship between Agentic AI and humans, unburdened by
                            routine tasks, travel logistics, and administrative blockers, so people can focus on what
                            matters most.
                        </p>
                    ) : (
                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                            To redefine how humans lead, work, and travel by delivering a trusted AI Executive Assistant
                            that eliminates chaos, enhances focus, and empowers users to prioritise what matters most.
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default VisionMission;
