"use client";

import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import Link from "next/link";

const SignupSuccess = () => {
  return (
    <MaxWidthWrapper className="mb-10 w-full items-center justify-center p-4">
      <section className="bg-white w-full rounded-2xl px-8 py-10 shadow">
        <h1 className="text-3xl font-bold mb-3 text-center">
          You're all set — Supervea is active!
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Your executive assistant is active. You are now positioned to reclaim
          approximately 3+ hours each week with Supervea’s intelligent task
          management and strategic coordination.
        </p>
        <div className="flex justify-center mt-10">
          <Link
            href="/dashboard"
            className="bg-primary text-white px-4 py-2 rounded block"
          >
            Go to Dashboard
          </Link>
        </div>
      </section>
    </MaxWidthWrapper>
  );
};

export default SignupSuccess;
