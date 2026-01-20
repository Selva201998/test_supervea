import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import PageTitle from "@/components/common/page-title";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "@/utils/constant";
import SectionBadge from "./section-badge";

const DELAY_ONE = 0.5;
const DELAY_TWO = 0.1;

const FAQ = () => {
    return (
        <section id="faq">
            <MaxWidthWrapper className="border-r border-l bg-secondary py-6 lg:py-16 dark:bg-background">
                <div className="flex flex-col items-center gap-3 text-center">
                    <Container animation="fadeDown" className="mb-2" delay={0.3}>
                        <SectionBadge title="FAQ" />
                    </Container>

                    <Container animation="fadeUp" delay={0.3}>
                        <PageTitle title="Answers to All Your Questions" />
                    </Container>

                    <Container animation="fadeUp" delay={0.4}>
                        <p className="mx-auto max-w-2xl text-gray-600 text-sm md:text-base">
                            Get answers to the most common questions and learn how to make the most of our services.
                        </p>
                    </Container>
                </div>

                <div className="mx-auto max-w-3xl pt-10">
                    <Accordion className="w-full space-y-4" collapsible type="single">
                        {FAQS.map((item, index) => (
                            <Container animation="fadeUp" delay={DELAY_ONE + index * DELAY_TWO} key={item?.question}>
                                <AccordionItem
                                    className="rounded-2xl border bg-gradient-to-b from-muted/50 to-background px-6 text-card-foreground shadow-sm"
                                    value={`item-${index}`}
                                >
                                    <AccordionTrigger className="cursor-pointer py-4 text-left font-normal text-primary text-sm hover:no-underline md:text-base">
                                        {item.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="pb-6 text-left text-primary/70 transition-all duration-300 ease-in-out">
                                        <div style={{ whiteSpace: "pre-wrap" }}>{item.answer}</div>
                                    </AccordionContent>
                                </AccordionItem>
                            </Container>
                        ))}
                    </Accordion>
                </div>
            </MaxWidthWrapper>
        </section>
    );
};

export default FAQ;
