import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type React from "react";
import Container from "@/components/common/container";

const jobs = {
    engineering: [
        {
            title: "Software Engineer - Full Stack",
            id: "1234567890",
            location: "US",
        },
    ],
    product_design: [
        {
            title: "Product Manager (AI Products)",
            id: "1234567890",
            location: "US",
        },
    ],
};

const JobsSection = ({ ref }: { ref: React.RefObject<HTMLElement | null> }) => {
    return (
        <section className="border-b" ref={ref}>
            <div className="mx-auto max-w-4xl border-r border-l">
                <h1 className="py-4 text-center text-3xl leading-relaxed lg:text-4xl">Talent Pool</h1>
                <div className="">
                    {Object.entries(jobs).map(([category, openJobs]) => (
                        <div key={category}>
                            <h2 className="border-t bg-secondary py-4 text-center font-semibold text-xl capitalize">
                                {category.replace(/_/g, " ")}
                            </h2>

                            <div className="">
                                {openJobs.map((job) => (
                                    <Container animation="blurIn" key={job.title}>
                                        <div className="flex items-center justify-between border-t p-4 transition">
                                            <p className="font-normal">{job.title}</p>
                                            <Link
                                                className="flex items-center text-sm"
                                                href={`/company/careers/${job.id}`}
                                            >
                                                Apply <ArrowRight className="ml-2 size-3" />
                                            </Link>
                                        </div>
                                    </Container>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default JobsSection;
