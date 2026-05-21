import { Button } from "@/components/ui/button";

const QuoteSection = ({ scrollToOpenRoles }: { scrollToOpenRoles: () => void }) => {
    return (
        <section className="border-b">
            <div className="mx-auto max-w-6xl border-r border-l px-6 py-6 lg:px-10 lg:py-8">
                <p className="mb-4 font-mono text-muted-foreground text-xs uppercase tracking-[0.2em]">
                    Our invitation
                </p>
                <blockquote className="max-w-3xl">
                    <p className="font-medium text-foreground text-xl leading-relaxed lg:text-2xl">
                        We are building for everyone who has ever felt buried by the grind and thought, “there has to
                        be a better way.” If that sounds like you, you will be right at home here. Come build with us,
                        let’s make- work feel like work again, the kind that truly matters.
                    </p>
                </blockquote>
                <Button
                    className="mt-6 cursor-pointer font-semibold"
                    onClick={scrollToOpenRoles}
                    type="button"
                    variant="outline"
                >
                    View Jobs
                </Button>
            </div>
        </section>
    );
};

export default QuoteSection;
