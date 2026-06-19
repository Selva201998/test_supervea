"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface HoverButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}

const HoverButton = ({
    className,
    children,
    ...props
}: HoverButtonProps & { ref?: RefObject<HTMLButtonElement | null> }) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [isListening, setIsListening] = useState(false);
    const [circles, setCircles] = useState<
        Array<{
            id: number;
            x: number;
            y: number;
            color: string;
            fadeState: "in" | "out" | null;
        }>
    >([]);
    const lastAddedRef = useRef(0);

    const NUM = 100;

    const createCircle = useCallback((x: number, y: number) => {
        const buttonWidth = buttonRef.current?.offsetWidth || 0;
        const xPos = x / buttonWidth;
        const color = `linear-gradient(to right, var(--circle-start) ${xPos * NUM}%, var(--circle-end) ${xPos * NUM}%)`;

        setCircles((prev) => [...prev, { id: Date.now(), x, y, color, fadeState: null }]);
    }, []);

    const handlePointerMove = useCallback(
        (event: React.PointerEvent<HTMLButtonElement>) => {
            if (!isListening) {
                return;
            }

            const currentTime = Date.now();
            if (currentTime - lastAddedRef.current > NUM) {
                lastAddedRef.current = currentTime;
                const rect = event.currentTarget.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                createCircle(x, y);
            }
        },
        [isListening, createCircle]
    );

    const handlePointerEnter = useCallback(() => {
        setIsListening(true);
    }, []);

    const handlePointerLeave = useCallback(() => {
        setIsListening(false);
    }, []);
    useEffect(() => {
        const TIMEOUT = 1000;
        for (const circle of circles) {
            if (!circle.fadeState) {
                setTimeout(() => {
                    setCircles((prev) => prev.map((c) => (c.id === circle.id ? { ...c, fadeState: "in" } : c)));
                }, 0);

                setTimeout(() => {
                    setCircles((prev) => prev.map((c) => (c.id === circle.id ? { ...c, fadeState: "out" } : c)));
                }, TIMEOUT);

                setTimeout(() => {
                    setCircles((prev) => prev.filter((c) => c.id !== circle.id));
                }, TIMEOUT * 2);
            }
        }
    }, [circles]);

    return (
        <button
            className={cn(
                "relative isolate rounded-3xl px-8 py-3",
                "font-medium text-base text-foreground leading-6",
                "bg-[rgba(43,55,80,0.1)] backdrop-blur-lg",
                "cursor-pointer overflow-hidden",
                "before:absolute before:inset-0 before:content-['']",
                "before:pointer-events-none before:rounded-[inherit]",
                "before:z-[1]",
                "before:shadow-[inset_0_0_0_1px_rgba(170,202,255,0.2),inset_0_0_16px_0_rgba(170,202,255,0.1),inset_0_-3px_12px_0_rgba(170,202,255,0.15),0_1px_3px_0_rgba(0,0,0,0.50),0_4px_12px_0_rgba(0,0,0,0.45)]",
                "before:mix-blend-multiply before:transition-transform before:duration-300",
                "active:before:scale-[0.975]",
                className
            )}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onPointerMove={handlePointerMove}
            ref={buttonRef}
            {...props}
            style={
                {
                    "--circle-start": "var(--tw-gradient-from, #a0d9f8)",
                    "--circle-end": "var(--tw-gradient-to, #3a5bbf)",
                } as React.CSSProperties
            }
        >
            {circles.map(({ id, x, y, color, fadeState }) => (
                <div
                    className={cn(
                        "absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full",
                        "pointer-events-none z-[-1] blur-lg transition-opacity duration-300",
                        fadeState === "in" && "opacity-75",
                        fadeState === "out" && "opacity-0 duration-[1.2s]",
                        !fadeState && "opacity-0"
                    )}
                    key={id}
                    style={{
                        left: x,
                        top: y,
                        background: color,
                    }}
                />
            ))}
            {children}
        </button>
    );
};

HoverButton.displayName = "HoverButton";

export { HoverButton };
