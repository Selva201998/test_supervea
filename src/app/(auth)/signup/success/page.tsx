"use client";

import Link from "next/link";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";

const SignupSuccess = () => {
    return (
        <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-3 sm:p-4">
            <section className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white px-4 py-8 shadow sm:px-6 sm:py-10 md:px-8">
                {/* Heading */}
                <h1 className="mb-4 break-words text-center font-bold text-2xl leading-tight sm:text-3xl md:text-4xl">
                    You're all set — Supervea is active!
                </h1>

                {/* Description */}
                <p className="mx-auto max-w-2xl break-words text-center text-gray-600 text-sm leading-6 sm:text-base">
                    Your AI Workflow Intelligence is active. You are now positioned to reclaim approximately{" "}
                    <span className="font-medium">3+ hours each week</span> with Supervea’s intelligent workflows and
                    operational coordination.
                </p>

                {/* Button */}
                <div className="mt-8 flex justify-center sm:mt-10">
                    <Link
                        className="w-full rounded bg-primary px-5 py-3 text-center text-sm text-white transition hover:opacity-90 sm:w-auto sm:text-base"
                        href="/workspace"
                    >
                        Go to Workspace
                    </Link>
                </div>
            </section>
        </MaxWidthWrapper>
    );
};

export default SignupSuccess;
