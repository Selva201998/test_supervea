"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Animation constants
const ANIMATION_DELAY_MS = 100;
const ANIMATION_DURATION_MS = 300;

type BannerProps = {
    message: string;
    ctaText?: string;
    ctaUrl?: string;
    className?: string;
    dismissible?: boolean;
    defaultVisible?: boolean;
};

const Banner = ({ message, ctaText, ctaUrl, className, dismissible = true, defaultVisible = true }: BannerProps) => {
    const [isVisible, setIsVisible] = useState(defaultVisible);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        if (defaultVisible) {
            const timer = setTimeout(() => {
                setIsAnimating(true);
            }, ANIMATION_DELAY_MS);

            return () => clearTimeout(timer);
        }
    }, [defaultVisible]);

    const handleClose = () => {
        setIsAnimating(false);

        setTimeout(() => {
            setIsVisible(false);
        }, ANIMATION_DURATION_MS);
    };

    if (!isVisible) {
        return null;
    }

    return (
        <header
            aria-live="polite"
            className={cn(
                // Base styles
                "relative w-full bg-primary text-white",
                // Animation classes
                "transition-all duration-300 ease-in-out",
                isAnimating ? "translate-y-0 opacity-100" : "translate-y-[-100%] opacity-0",
                className
            )}
        >
            <div className="container mx-auto px-4 py-2">
                <div className="flex items-center justify-center">
                    {/* Main content area */}
                    <div className="flex flex-1 items-center justify-center gap-4">
                        {/* Announcement message */}
                        <p className="line-clamp-1 text-center font-medium text-white/90 text-xs leading-relaxed">
                            {message}
                        </p>

                        {/* Optional CTA button */}
                        {ctaText && ctaUrl && (
                            <Button
                                asChild
                                className="border-white/20 bg-transparent text-black text-xs hover:bg-white/10 hover:text-white focus-visible:ring-white/20"
                                size="sm"
                                variant="outline"
                            >
                                <a
                                    className="whitespace-nowrap"
                                    href={ctaUrl}
                                    rel="noopener noreferrer"
                                    target="_blank"
                                >
                                    {ctaText}
                                </a>
                            </Button>
                        )}
                    </div>

                    {/* Close button */}
                    {dismissible && (
                        <Button
                            aria-label="Close announcement"
                            className="ml-4 size-6 cursor-pointer text-white/70 hover:bg-white/10 hover:text-white focus-visible:ring-white/20"
                            onClick={handleClose}
                            size="icon"
                            variant="ghost"
                        >
                            <X className="size-4" />
                        </Button>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Banner;
