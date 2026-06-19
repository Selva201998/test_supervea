"use client";

import { motion, useAnimationFrame } from "motion/react";
import React, { useCallback, useRef } from "react";

interface CircularMotionProps {
    children: React.ReactNode[];
    radius?: number;
    speed?: number;
}

const DEFAULT_RADIUS = 320;
const DEFAULT_SPEED = 0.01;
const FULL_CIRCLE = 2 * Math.PI;
const CONTAINER_PADDING = 200;
const TRANSITION_DELAY_STEP = 0.1;
const TRANSITION_DURATION = 0.5;
const HOVER_HIT_RADIUS = 56; // px around each icon centre = hover zone

export default function CircularMotion({
    radius = DEFAULT_RADIUS,
    speed = DEFAULT_SPEED,
    children,
}: CircularMotionProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const count = children.length;

    // ── All mutable state in refs — zero React re-renders from this component ──
    const rotationRef = useRef(0);
    const lastTimeRef = useRef<number | null>(null);
    const mouseRef = useRef<{ x: number; y: number } | null>(null);
    const hoverPausedRef = useRef(false); // true when cursor is near an icon

    // Track mouse relative to container centre on the stable outer div
    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) {
            return;
        }
        mouseRef.current = {
            x: e.clientX - rect.left - rect.width / 2,
            y: e.clientY - rect.top - rect.height / 2,
        };
    }, []);

    const handleMouseLeave = useCallback(() => {
        mouseRef.current = null;
        hoverPausedRef.current = false;
    }, []);

    useAnimationFrame((t) => {
        const container = containerRef.current;
        if (!container) {
            return;
        }

        // ── 1. Compute current icon positions ───────────────────────────────────
        const nodes = container.children;
        const currentRotation = rotationRef.current;
        const mouse = mouseRef.current;
        let anyHovered = false;

        for (let i = 0; i < nodes.length; i++) {
            const angle = currentRotation + (i * FULL_CIRCLE) / count;
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);

            // Proximity check — pure math, no DOM hover on moving elements
            if (mouse) {
                const dx = mouse.x - x;
                const dy = mouse.y - y;
                if (dx * dx + dy * dy < HOVER_HIT_RADIUS * HOVER_HIT_RADIUS) {
                    anyHovered = true;
                }
            }
        }

        hoverPausedRef.current = anyHovered;

        // ── 2. Decide whether to advance rotation ───────────────────────────────
        // Paused if: cursor near an icon  OR  external speed === 0 (modal open)
        const paused = hoverPausedRef.current || speed === 0;

        if (!paused && lastTimeRef.current !== null) {
            const delta = t - lastTimeRef.current;
            if (delta > 0 && delta < 100) {
                rotationRef.current += delta * speed * 0.01;
            }
        }

        // Reset lastTime when resuming from pause so there's no position jump
        if (paused) {
            lastTimeRef.current = null;
        } else {
            lastTimeRef.current = t;
        }

        // ── 3. Apply transforms ─────────────────────────────────────────────────
        for (let i = 0; i < nodes.length; i++) {
            const angle = rotationRef.current + (i * FULL_CIRCLE) / count;
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);
            const el = nodes[i] as HTMLElement;
            el.style.transform = `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), 0)`;
        }
    });

    return (
        <div
            className="absolute top-1/2 left-1/2 flex items-center justify-center"
            onMouseLeave={handleMouseLeave}
            onMouseMove={handleMouseMove}
            ref={containerRef}
            style={{
                transform: "translate(-50%, -50%)",
                width: radius * 2 + CONTAINER_PADDING,
                height: radius * 2 + CONTAINER_PADDING,
            }}
        >
            {React.Children.toArray(children).map((child, index) => {
                const childKey = React.isValidElement(child) && child.key != null ? String(child.key) : `cm-${index}`;

                return (
                    <motion.div
                        animate={{ opacity: 1, scale: 1 }}
                        className="pointer-events-auto absolute top-1/2 left-1/2"
                        initial={{ opacity: 0, scale: 0.6 }}
                        key={childKey}
                        style={{ willChange: "transform" }}
                        transition={{
                            delay: index * TRANSITION_DELAY_STEP,
                            duration: TRANSITION_DURATION,
                        }}
                    >
                        {child}
                    </motion.div>
                );
            })}
        </div>
    );
}
