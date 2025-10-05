"use client";
import { type HTMLMotionProps, motion } from "motion/react";
import { cn } from "@/lib/utils";

export const GRADIENT_ANGLES = {
    top: 0,
    right: 90,
    bottom: 180,
    left: 270,
};

const NUM_SEGMENTS = 3;
const NUM = 100;

export type ProgressiveBlurProps = {
    direction?: keyof typeof GRADIENT_ANGLES;
    blurLayers?: number;
    className?: string;
    blurIntensity?: number;
} & HTMLMotionProps<"div">;

export function ProgressiveBlur({
    direction = "bottom",
    blurLayers = 8,
    className,
    blurIntensity = 0.25,
    ...props
}: ProgressiveBlurProps) {
    const layers = Math.max(blurLayers, 2);
    const segmentSize = 1 / (blurLayers + 1);

    return (
        <div className={cn("relative", className)}>
            {Array.from({ length: layers }).map((_, index) => {
                const angle = GRADIENT_ANGLES[direction];
                const gradientStops = [
                    index * segmentSize,
                    (index + 1) * segmentSize,
                    (index + 2) * segmentSize,
                    (index + NUM_SEGMENTS) * segmentSize,
                ].map(
                    (pos, posIndex) => `rgba(255, 255, 255, ${posIndex === 1 || posIndex === 2 ? 1 : 0}) ${pos * NUM}%`
                );

                const gradient = `linear-gradient(${angle}deg, ${gradientStops.join(", ")})`;

                return (
                    <motion.div
                        className="pointer-events-none absolute inset-0 rounded-[inherit]"
                        key={`${index}-${angle}-${gradientStops.join(", ")}`}
                        style={{
                            maskImage: gradient,
                            WebkitMaskImage: gradient,
                            backdropFilter: `blur(${index * blurIntensity}px)`,
                            WebkitBackdropFilter: `blur(${index * blurIntensity}px)`,
                        }}
                        {...props}
                    />
                );
            })}
        </div>
    );
}
