import { motion } from "motion/react";
import { type ComponentPropsWithoutRef, forwardRef, type PropsWithChildren, type RefObject, useRef } from "react";
import { useResizeObserver } from "@/hooks/use-resize-observer";
import { cn } from "@/lib/utils";

type AnimatedSizeContainerProps = PropsWithChildren<{
    width?: boolean;
    height?: boolean;
}> &
    Omit<ComponentPropsWithoutRef<typeof motion.div>, "animate" | "children">;

/**
 * A container with animated width and height (each optional) based on children dimensions
 */
const AnimatedSizeContainer = forwardRef<HTMLDivElement, AnimatedSizeContainerProps>(
    (
        { width = false, height = false, className, transition, children, ...rest }: AnimatedSizeContainerProps,
        forwardedRef
    ) => {
        const containerRef = useRef<HTMLDivElement>(null);
        const resizeObserverEntry = useResizeObserver(containerRef as RefObject<Element>);

        return (
            <motion.div
                animate={{
                    width: width ? (resizeObserverEntry?.contentRect?.width ?? "auto") : "auto",
                    height: height ? (resizeObserverEntry?.contentRect?.height ?? "auto") : "auto",
                }}
                className={cn("overflow-hidden", className)}
                ref={forwardedRef}
                transition={transition ?? { type: "keyframes", duration: 0.3 }}
                {...rest}
            >
                <div className={cn(height && "h-max", width && "w-max")} ref={containerRef}>
                    {children}
                </div>
            </motion.div>
        );
    }
);

AnimatedSizeContainer.displayName = "AnimatedSizeContainer";

export { AnimatedSizeContainer };
