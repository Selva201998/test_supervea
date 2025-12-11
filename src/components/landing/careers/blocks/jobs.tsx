import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type React from "react";
import Container from "@/components/common/container";

const jobs = {
    engineering: [
        { title: "Software Engineer - Full Stack", id: "1234567890", location: "US" },
        { title: "Software Engineer - Backend (Node.js / Python)", id: "1234567890", location: "US" },
        { title: "Software Engineer - Frontend (React / Next.js)", id: "1234567890", location: "US" },
        { title: "Founding Engineer - Generalist", id: "1234567890", location: "US" },
        { title: "AI Engineer - LLM Integrations", id: "1234567890", location: "US" },
        { title: "AI Research Engineer", id: "1234567890", location: "US" },
        { title: "Machine Learning Engineer (Model Optimization)", id: "1234567890", location: "US" },
        { title: "Data Engineer (Pipelines & ETL)", id: "1234567890", location: "US" },
        { title: "DevOps Engineer (Cloud & CI/CD)", id: "1234567890", location: "US" },
        { title: "Site Reliability Engineer (SRE)", id: "1234567890", location: "US" },
        { title: "Platform Engineer", id: "1234567890", location: "US" },
        { title: "Mobile Engineer - Android (Kotlin)", id: "1234567890", location: "US" },
        { title: "Mobile Engineer - iOS (Swift)", id: "1234567890", location: "US" },
    ],
    product_design: [
        { title: "Product Manager (AI Products)", id: "1234567890", location: "US" },
        { title: "Associate Product Manager", id: "1234567890", location: "US" },
        { title: "UI/UX Designer", id: "1234567890", location: "US" },
        { title: "Product Designer (Web & Mobile)", id: "1234567890", location: "US" },
        { title: "UX Researcher", id: "1234567890", location: "US" },
    ],
    business_ops_sales: [
        { title: "Business Operations Associate", id: "1234567890", location: "US" },
        { title: "Customer Success Manager", id: "1234567890", location: "US" },
        { title: "Technical Support Specialist", id: "1234567890", location: "US" },
        { title: "Sales Development Representative (SDR)", id: "1234567890", location: "US" },
        { title: "Account Executive - Mid Market", id: "1234567890", location: "US" },
        { title: "Partnerships Manager", id: "1234567890", location: "US" },
    ],
    leadership: [
        { title: "Head of Engineering", id: "1234567890", location: "US" },
        { title: "Head of AI", id: "1234567890", location: "US" },
        { title: "Head of Product", id: "1234567890", location: "US" },
        { title: "Head of Design", id: "1234567890", location: "US" },
        { title: "Head of People & Culture", id: "1234567890", location: "US" },
    ],
};

const JobsSection = ({ ref }: { ref: React.RefObject<HTMLElement | null> }) => {
    return (
        <section className="border-b" ref={ref}>
            <div className="mx-auto max-w-4xl border-r border-l">
                <h1 className="py-4 text-center text-3xl leading-relaxed lg:text-4xl">Open Roles</h1>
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
