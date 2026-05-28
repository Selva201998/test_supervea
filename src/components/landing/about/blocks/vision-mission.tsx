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
        <section className="border-b">
            <div className="mx-auto max-w-6xl border-r border-l px-6 py-6 lg:px-10 lg:py-8">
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
                                className="absolute inset-0 border-b-1 border-b-black dark:border-b-white"
                                layoutId="switch"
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
                                className="absolute inset-0 border-b-1 border-b-black dark:border-b-white"
                                layoutId="switch"
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        )}
                        <span className="relative flex items-center gap-2">Our Mission</span>
                    </button>
                </div>

                {/* Content */}
                <div className="pt-4">
                    {selected === "0" ? (
                        <p className="text-muted-foreground">
                            A world where humans and AI work together seamlessly through intelligent, governed systems
                            that eliminate operational friction, reduce complexity, and give people back the time and
                            focus to do meaningful work.
                        </p>
                    ) : (
                        <p className="text-muted-foreground">
                            To redefine how people and organisations operate through AI Workflow Intelligence that
                            transforms fragmented tasks, workflows, and systems into coordinated, intelligent
                            execution.
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default VisionMission;
