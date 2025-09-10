"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export type PlatformIconHandle = {
    startAnimation: () => void;
    stopAnimation: () => void;
};

interface PlatformIconProps extends HTMLAttributes<HTMLButtonElement> {
    size?: number;
}

const MAGIC_NUMBER = 0.25;

const pathVariants: Variants = {
    normal: {
        translateX: 0,
        opacity: 1,
        transition: {
            type: "tween",
            stiffness: 200,
            damping: 13,
        },
    },
    animate: (i: number) => ({
        translateX: [2 * i, 0],
        opacity: [0, 1],
        transition: {
            delay: MAGIC_NUMBER * (2 - i),
            type: "tween",
            stiffness: 200,
            damping: 13,
        },
    }),
};

const PlatformIcon = forwardRef<PlatformIconHandle, PlatformIconProps>(
    ({ onMouseEnter, onMouseLeave, className, size = 28 }, ref) => {
        const controls = useAnimation();
        const isControlledRef = useRef(false);

        useImperativeHandle(ref, () => {
            isControlledRef.current = true;

            return {
                startAnimation: () => controls.start("animate"),
                stopAnimation: () => controls.start("normal"),
            };
        });

        const handleMouseEnter = useCallback(
            (e: React.MouseEvent<HTMLButtonElement>) => {
                if (isControlledRef.current) {
                    onMouseEnter?.(e);
                } else {
                    controls.start("animate");
                }
            },
            [controls, onMouseEnter]
        );

        const handleMouseLeave = useCallback(
            (e: React.MouseEvent<HTMLButtonElement>) => {
                if (isControlledRef.current) {
                    onMouseLeave?.(e);
                } else {
                    controls.start("normal");
                }
            },
            [controls, onMouseLeave]
        );

        const handleFocus = useCallback(() => {
            if (isControlledRef.current) {
                // Focus event doesn't need to pass the event to mouse handlers
                return;
            }
            controls.start("animate");
        }, [controls]);

        const handleBlur = useCallback(() => {
            if (isControlledRef.current) {
                // Blur event doesn't need to pass the event to mouse handlers
                return;
            }
            controls.start("normal");
        }, [controls]);

        return (
            <button
                aria-label="Platform icon with animation"
                className={cn(className, "cursor-pointer border-none bg-transparent p-0")}
                onBlur={handleBlur}
                onFocus={handleFocus}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                type="button"
            >
                <svg
                    fill="none"
                    height={size}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    width={size}
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <title>Platform</title>
                    <motion.path animate={controls} custom={2} d="M6 5v14" variants={pathVariants} />
                    <motion.path animate={controls} custom={1} d="M2 7v10" variants={pathVariants} />
                    <rect height="18" rx="2" width="12" x="10" y="3" />
                </svg>
            </button>
        );
    }
);

PlatformIcon.displayName = "PlatformIcon";

export { PlatformIcon };
