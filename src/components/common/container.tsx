"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
    animation?: "fadeUp" | "fadeDown" | "fadeLeft" | "fadeRight" | "scaleUp" | "blurIn";
    children: ReactNode;
    className?: string;
    delay?: number;
    words?: boolean;
}

const ANIMATION_DURATION = 0.3;
const ANIMATION_DELAY = 0.2;
const ANIMATION_EASE = "easeOut";
const ANIMATION_DURATION_WORDS = 0.9;
const ANIMATION_DELAY_WORDS = 0.05;

// TODO: If mobile then reduce animation duration or remove it
const getVariants = (animation: ContainerProps["animation"]) => {
    switch (animation) {
        case "fadeUp":
            return { opacity: 0, y: 20 };
        case "fadeDown":
            return { opacity: 0, y: -20 };
        case "fadeLeft":
            return { opacity: 0, x: -20 };
        case "fadeRight":
            return { opacity: 0, x: 20 };
        case "scaleUp":
            return { opacity: 0, scale: 0.95 };
        case "blurIn":
            return {
                opacity: 0,
                filter: "blur(10px)",
                y: 10,
            };
        default:
            return { opacity: 0, y: 20 };
    }
};

const Container = ({ children, className, animation = "fadeUp", delay = 0, words = false }: ContainerProps) => {
    if (words && typeof children === "string") {
        return (
            <div className={cn("mx-auto w-full", className)}>
                {children.split(" ").map((word, index) => (
                    <motion.span
                        className="inline-block"
                        initial={{
                            opacity: 0,
                            filter: "blur(10px)",
                            y: 10,
                        }}
                        key={`${word}`}
                        transition={{
                            duration: ANIMATION_DURATION_WORDS,
                            delay: (delay + index) * ANIMATION_DELAY_WORDS,
                            ease: "easeOut",
                        }}
                        viewport={{ once: true }}
                        whileInView={{
                            opacity: 1,
                            filter: "blur(0px)",
                            y: 0,
                        }}
                    >
                        {word}&nbsp;
                    </motion.span>
                ))}
            </div>
        );
    }

    return (
        <motion.div
            className={className}
            initial={getVariants(animation)}
            transition={{
                duration: ANIMATION_DURATION,
                delay: delay * ANIMATION_DELAY,
                ease: ANIMATION_EASE,
            }}
            viewport={{ once: true }}
            whileInView={{
                opacity: 1,
                y: 0,
                x: 0,
                scale: 1,
                filter: "blur(0px)",
            }}
        >
            {children}
        </motion.div>
    );
};

export default Container;
