"use client";

import Link from "next/link";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";

const SignupSuccess = () => {
  return (
    <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-3 sm:p-4">
      <section className="w-full max-w-3xl rounded-2xl bg-white px-4 sm:px-6 md:px-8 py-8 sm:py-10 shadow overflow-hidden">
        {/* Heading */}
        <h1 className="mb-4 text-center font-bold text-2xl sm:text-3xl md:text-4xl leading-tight break-words">
          You're all set — Supervea is active!
        </h1>

        {/* Description */}
        <p className="mx-auto max-w-2xl text-center text-sm sm:text-base text-gray-600 leading-6 break-words">
          Your AI Workflow Intelligence is active. You are now positioned to
          reclaim approximately{" "}
          <span className="font-medium">3+ hours each week</span> with
          Supervea’s intelligent workflows and operational coordination.
        </p>

        {/* Button */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <Link
            className="w-full sm:w-auto text-center rounded bg-primary px-5 py-3 text-sm sm:text-base text-white transition hover:opacity-90"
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
