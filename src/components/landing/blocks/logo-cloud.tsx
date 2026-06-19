import Image from "next/image";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";

const LOGOS = [
    { name: "Nvidia", src: "https://cdn.simpleicons.org/nvidia" },
    { name: "GitHub", src: "https://cdn.simpleicons.org/github" },
    { name: "Nike", src: "https://cdn.simpleicons.org/nike" },
    { name: "Lemon Squeezy", src: "https://cdn.simpleicons.org/lemonsqueezy" },
    { name: "Laravel", src: "https://cdn.simpleicons.org/laravel" },
    { name: "Anthropic", src: "https://cdn.simpleicons.org/anthropic" },
    { name: "Stripe", src: "https://cdn.simpleicons.org/stripe" },
    { name: "Vercel", src: "https://cdn.simpleicons.org/vercel" },
    { name: "Figma", src: "https://cdn.simpleicons.org/figma" },
    { name: "Notion", src: "https://cdn.simpleicons.org/notion" },
];

export default function LogoCloud() {
    return (
        <section className="overflow-hidden bg-secondary py-8 lg:py-16 dark:bg-background">
            <div className="group relative m-auto max-w-7xl px-6">
                <div className="flex flex-col items-center md:flex-row">
                    <div className="md:max-w-44 md:border-r md:pr-6">
                        <p className="text-end text-lg">Loved by Users of:</p>
                    </div>
                    <div className="relative py-6 md:w-[calc(100%-11rem)]">
                        <InfiniteSlider gap={112} speed={40} speedOnHover={20}>
                            {LOGOS.map((logo) => (
                                <div className="flex items-center" key={logo.name}>
                                    <Image
                                        alt={`${logo.name} Logo`}
                                        className="mx-auto w-auto"
                                        height={36}
                                        src={logo.src}
                                        style={{
                                            height: "36px",
                                            width: "auto",
                                            // Force all logos to black; invert handles dark mode
                                            filter: "brightness(0)",
                                        }}
                                        unoptimized
                                        width={36}
                                    />
                                </div>
                            ))}
                        </InfiniteSlider>

                        <div className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-background" />
                        <div className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-background" />
                        <ProgressiveBlur
                            blurIntensity={1}
                            className="pointer-events-none absolute top-0 left-0 h-full w-20"
                            direction="left"
                        />
                        <ProgressiveBlur
                            blurIntensity={1}
                            className="pointer-events-none absolute top-0 right-0 h-full w-20"
                            direction="right"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
