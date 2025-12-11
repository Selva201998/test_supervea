import Image from "next/image";
import { Button } from "@/components/ui/button";

const QuoteSection = ({ scrollToOpenRoles }: { scrollToOpenRoles: () => void }) => {
    return (
        <section className="border-b">
            <div className="mx-auto max-w-4xl border-r border-l p-8 pt-0 text-center">
                <div className="relative mx-auto h-[300px] w-full overflow-hidden rounded-lg text-center">
                    <Image
                        alt="quote"
                        className="mx-auto rounded-lg grayscale"
                        height={400}
                        src="https://www.pngmart.com/files/22/Illustration-Art-PNG-Isolated-Photos.png"
                        width={400}
                    />
                    <div className="absolute inset-0 bg-radial from-transparent to-70% to-background" />
                </div>
                <blockquote>
                    <h1 className="leading-relaxed">
                        <i className="text-muted-foreground">
                            We are building for everyone who has ever felt buried by the grind and thought, “there has
                            to be a better way.” If that sounds like you, you will be right at home here. Come build
                            with us, let’s make- work feel like work again, the kind that truly matters.
                        </i>
                        <footer className="mt-4">
                            <cite className="flex items-center gap-2">
                                <span>Join our Talent Pool - </span>
                                <Button
                                    className="flex cursor-pointer items-center gap-2 font-semibold underline"
                                    onClick={scrollToOpenRoles}
                                    variant="link"
                                >
                                    View Jobs
                                </Button>
                            </cite>
                        </footer>
                    </h1>
                </blockquote>
            </div>
        </section>
    );
};

export default QuoteSection;
