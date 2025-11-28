import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AnimatedGroup } from "@/components/ui/animated-group";

const HeroSection = () => {
    return (
        <section className="border-b pt-8">
            <div className="mx-auto max-w-4xl border-r border-l px-4 lg:px-0">
                <h1 className="mt-8 text-center font-bold text-3xl lg:text-4xl">Careers At Supervea</h1>
                <p className="text-center text-md text-muted-foreground leading-relaxed">
                    Globally situated team, making wonders happen.
                </p>
                <section className="mt-8 border-t bg-secondary py-8 md:py-8">
                    <div className="mx-auto max-w-4xl px-8 lg:px-0">
                        <AnimatedGroup>
                            <Link
                                className="group mx-auto flex w-fit items-center gap-4 rounded-full border bg-muted-foreground/5 p-1 pl-4 shadow-md shadow-zinc-950/5 transition-colors duration-300 hover:bg-background dark:border-t-white/5 dark:shadow-zinc-950 dark:hover:border-t-border"
                                href="/company/about"
                            >
                                <span className="text-foreground text-sm">About Supervea And Team</span>
                                <span className="block h-4 w-0.5 border-l bg-white dark:border-background dark:bg-zinc-700" />

                                <div className="size-6 overflow-hidden rounded-full bg-background duration-500 group-hover:bg-muted-foreground/10">
                                    <div className="-translate-x-1/2 flex w-12 duration-500 ease-in-out group-hover:translate-x-0">
                                        <span className="flex size-6">
                                            <ArrowRight className="m-auto size-3" />
                                        </span>
                                        <span className="flex size-6">
                                            <ArrowRight className="m-auto size-3" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </AnimatedGroup>
                    </div>
                </section>
            </div>
        </section>
    );
};

export default HeroSection;
