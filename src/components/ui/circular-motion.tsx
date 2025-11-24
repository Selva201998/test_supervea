"use client";

import { motion, useAnimationFrame } from "motion/react";
import React, { useRef } from "react";

type CircularMotionProps = {
    radius?: number;
    speed?: number;
    children: React.ReactNode[];
};

const DEFAULT_RADIUS = 320;
const DEFAULT_SPEED = 0.05;

const FULL_CIRCLE = 2 * Math.PI;
const CONTAINER_PADDING = 200;
const TIME_NORMALIZATION = 100;

const CHILD_INITIAL_SCALE = 0.6;
const CHILD_INITIAL_OPACITY = 0;

const CHILD_ANIMATION_DELAY = 0.1;
const CHILD_ANIMATION_DURATION = 0.5;

export default function CircularMotion({
    radius = DEFAULT_RADIUS,
    speed = DEFAULT_SPEED,
    children,
}: CircularMotionProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const count = children.length;

    useAnimationFrame((t) => {
        const container = containerRef.current;
        if (!container) {
            return;
        }

        const nodes = container.children;
        const timeOffset = (t * speed) / TIME_NORMALIZATION;

        for (let i = 0; i < nodes.length; i++) {
            const angle = timeOffset + (i * FULL_CIRCLE) / count;
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);

            const el = nodes[i] as HTMLElement;
            el.style.transform = `translate(${x}px, ${y}px)`;
        }
    });

    return (
        <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            ref={containerRef}
            style={{
                width: radius * 2 + CONTAINER_PADDING,
                height: radius * 2 + CONTAINER_PADDING,
                margin: "auto",
            }}
        >
            {React.Children.toArray(children).map((child, index) => {
                const childKey = React.isValidElement(child) && child.key != null ? String(child.key) : `cm-${index}`;

                return (
                    <motion.div
                        animate={{ opacity: 1, scale: 1 }}
                        className="-translate-x-1/2 -translate-y-1/2 pointer-events-auto absolute top-1/2 left-1/2"
                        initial={{
                            opacity: CHILD_INITIAL_OPACITY,
                            scale: CHILD_INITIAL_SCALE,
                        }}
                        key={childKey}
                        transition={{
                            delay: index * CHILD_ANIMATION_DELAY,
                            duration: CHILD_ANIMATION_DURATION,
                        }}
                    >
                        {child}
                    </motion.div>
                );
            })}
        </div>
    );
}
