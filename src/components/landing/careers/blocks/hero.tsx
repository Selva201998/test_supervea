import { ArrowRight } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
    return (
        <section className="border-b">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 border-r border-l px-6 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-10 lg:py-8">
                <div>
                    <p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.2em]">
                        Careers
                    </p>
                    <h1 className="mt-2 font-bold text-2xl tracking-tight lg:text-3xl">
                        Globally situated team, making wonders happen.
                    </h1>
                </div>
                <Link
                    className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full border bg-muted/40 py-1.5 pr-1.5 pl-4 transition-colors duration-300 hover:bg-muted"
                    href="/company/about"
                >
                    <span className="text-foreground text-sm">About Supervea</span>
                    <span className="block h-4 w-px bg-border" />
                    <span className="flex size-6 items-center justify-center overflow-hidden rounded-full bg-background transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
                        <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                </Link>
            </div>
        </section>
    );
};

export default HeroSection;
