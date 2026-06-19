"use client";

import { motion } from "motion/react";
import { type ComponentPropsWithoutRef, useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const MAGIC_NUMBER = 0.1;

export interface AnimatedGridPatternProps extends ComponentPropsWithoutRef<"svg"> {
    duration?: number;
    height?: number;
    maxOpacity?: number;
    numSquares?: number;
    repeatDelay?: number;
    strokeDasharray?: number;
    width?: number;
    x?: number;
    y?: number;
}

export function AnimatedGridPattern({
    width = 40,
    height = 40,
    x = -1,
    y = -1,
    strokeDasharray = 0,
    numSquares = 50,
    className,
    maxOpacity = 0.5,
    duration = 4,
    ...props
}: AnimatedGridPatternProps) {
    const idx = useId();
    const containerRef = useRef(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    const [squares, setSquares] = useState(() => generateSquares(numSquares));

    function getPos() {
        return [
            Math.floor((Math.random() * dimensions.width) / width),
            Math.floor((Math.random() * dimensions.height) / height),
        ];
    }

    // Adjust the generateSquares function to return objects with an id, x, and y
    function generateSquares(count: number) {
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            pos: getPos(),
        }));
    }

    // Function to update a single square's position
    const updateSquarePosition = (id: number) => {
        setSquares((currentSquares) =>
            currentSquares.map((sq) =>
                sq.id === id
                    ? {
                          ...sq,
                          pos: getPos(),
                      }
                    : sq
            )
        );
    };

    // Update squares to animate in
    // useEffect(() => {
    //     if (dimensions.width && dimensions.height) {
    //         setSquares(generateSquares(numSquares));
    //     }
    // }, [dimensions]);

    // Resize observer to update container dimensions
    useEffect(() => {
        const resizeObserver = new ResizeObserver((entries) => {
            for (const entry of entries) {
                setDimensions({
                    width: entry.contentRect.width,
                    height: entry.contentRect.height,
                });
            }
        });

        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        return () => {
            if (containerRef.current) {
                resizeObserver.unobserve(containerRef.current);
            }
        };
    }, []);

    return (
        <svg
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute inset-0 h-full w-full fill-gray-400/30 stroke-gray-400/30",
                className
            )}
            ref={containerRef}
            {...props}
        >
            <defs>
                <pattern height={height} id={idx} patternUnits="userSpaceOnUse" width={width} x={x} y={y}>
                    <path d={`M.5 ${height}V.5H${width}`} fill="none" strokeDasharray={strokeDasharray} />
                </pattern>
            </defs>
            <rect fill={`url(#${idx})`} height="100%" width="100%" />
            <svg className="overflow-visible" x={x} y={y}>
                <title>Square</title>
                {squares.map(({ pos: [X, Y], id }, index) => (
                    <motion.rect
                        animate={{ opacity: maxOpacity }}
                        fill="currentColor"
                        height={height - 1}
                        initial={{ opacity: 0 }}
                        key={`${X}-${Y}-${index * 2}`}
                        onAnimationComplete={() => updateSquarePosition(id)}
                        strokeWidth="0"
                        transition={{
                            duration,
                            repeat: 1,
                            delay: index * MAGIC_NUMBER,
                            repeatType: "reverse",
                        }}
                        width={width - 1}
                        x={X * width + 1}
                        y={Y * height + 1}
                    />
                ))}
            </svg>
        </svg>
    );
}
